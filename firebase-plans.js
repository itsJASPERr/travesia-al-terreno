import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { arrayRemove, arrayUnion, collection, doc, getFirestore, onSnapshot, query, runTransaction, serverTimestamp, setDoc, updateDoc, where } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

export function connectFirebase(config) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const database = getFirestore(app);
  const google = new GoogleAuthProvider();
  const groups = collection(database, 'groups');
  const collectionFor = (uid, groupId) => groupId
    ? collection(database, 'groups', groupId, 'plans')
    : collection(database, 'users', uid, 'plans');
  const documentFor = (uid, key, groupId) => doc(collectionFor(uid, groupId), `plan-${encodeURIComponent(key)}`);
  const matchesVersion = (record, revision, generation) =>
    (record?.revision ?? null) === revision && (record?.generation ?? null) === generation;

  return {
    observeAccount(onChange, onError) {
      return onAuthStateChanged(auth, onChange, onError);
    },
    signIn() { return signInWithPopup(auth, google); },
    signOut() { return signOut(auth); },
    watchGroups(uid, email, onChange, onError) {
      const results = [null, null];
      const queries = [query(groups, where('ownerUid', '==', uid)), query(groups, where('memberEmails', 'array-contains', email))];
      const unsubscribe = queries.map((source, index) => onSnapshot(source, { includeMetadataChanges: true }, (snapshot) => {
        results[index] = {
          groups: snapshot.docs.map((record) => ({ ...record.data(), id: record.id })),
          confirmed: !snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites
        };
        if (results.every(Boolean)) {
          const records = results.flatMap(({ groups }) => groups);
          onChange([...new Map(records.map((group) => [group.id, group])).values()], results.every(({ confirmed }) => confirmed));
        }
      }, onError));
      return () => unsubscribe.forEach((stop) => stop());
    },
    async createGroup(uid, name) {
      const ref = doc(groups);
      const group = { name, ownerUid: uid, memberEmails: [] };
      await setDoc(ref, group);
      return { ...group, id: ref.id };
    },
    setGroupMember(groupId, email, add) {
      return updateDoc(doc(groups, groupId), { memberEmails: add ? arrayUnion(email) : arrayRemove(email) });
    },
    watchPlans(uid, onChange, onError, groupId) {
      return onSnapshot(collectionFor(uid, groupId), { includeMetadataChanges: true }, (snapshot) => {
        onChange(snapshot.docs.map((plan) => {
          const { name, state, revision, pinned, updatedAt, generation = null } = plan.data({ serverTimestamps: 'estimate' });
          return { key: decodeURIComponent(plan.id.slice('plan-'.length)), name, snapshot: state, revision, generation, pinned, savedAt: updatedAt?.toMillis() ?? 0 };
        }), !snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites);
      }, onError);
    },
    savePlan(uid, key, { name, snapshot, expectedRevision, expectedGeneration = null, pinned = false }, groupId) {
      const ref = documentFor(uid, key, groupId);
      return runTransaction(database, async (transaction) => {
        const existing = (await transaction.get(ref)).data();
        if (!matchesVersion(existing, expectedRevision, expectedGeneration)) return null;
        const revision = (expectedRevision ?? 0) + 1;
        const savedPin = existing?.pinned ?? pinned;
        const generation = existing ? existing.generation ?? null : crypto.randomUUID();
        transaction.set(ref, { name, state: snapshot, revision, ...(generation ? { generation } : {}), pinned: savedPin, updatedAt: serverTimestamp() });
        return { name, snapshot, revision, generation, pinned: savedPin, savedAt: Date.now() };
      });
    },
    deletePlan(uid, key, { revision, generation = null }, groupId) {
      const ref = documentFor(uid, key, groupId);
      return runTransaction(database, async (transaction) => {
        const existing = (await transaction.get(ref)).data();
        if (!existing) return true;
        if (!matchesVersion(existing, revision, generation)) return false;
        transaction.delete(ref);
        return true;
      });
    },
    pinPlan(uid, key, pinned, groupId) {
      return updateDoc(documentFor(uid, key, groupId), { pinned });
    }
  };
}
