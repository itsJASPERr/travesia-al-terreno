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

  return {
    observeAccount(onChange, onError) {
      return onAuthStateChanged(auth, onChange, onError);
    },
    signIn() { return signInWithPopup(auth, google); },
    signOut() { return signOut(auth); },
    watchGroups(uid, email, onChange, onError) {
      const results = [null, null];
      const queries = [query(groups, where('ownerUid', '==', uid)), query(groups, where('memberEmails', 'array-contains', email))];
      const unsubscribe = queries.map((source, index) => onSnapshot(source, (snapshot) => {
        results[index] = snapshot.docs.map((record) => ({ ...record.data(), id: record.id }));
        if (results.every(Boolean)) onChange([...new Map(results.flat().map((group) => [group.id, group])).values()]);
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
      return onSnapshot(collectionFor(uid, groupId), (snapshot) => {
        onChange(snapshot.docs.map((plan) => {
          const { name, state, revision, pinned, updatedAt } = plan.data({ serverTimestamps: 'estimate' });
          return { name, snapshot: state, revision, pinned, savedAt: updatedAt?.toMillis() ?? 0 };
        }));
      }, onError);
    },
    savePlan(uid, key, { name, snapshot, expectedRevision, pinned = false }, groupId) {
      const ref = documentFor(uid, key, groupId);
      return runTransaction(database, async (transaction) => {
        const existing = (await transaction.get(ref)).data();
        if ((existing?.revision ?? null) !== expectedRevision) return null;
        const revision = (expectedRevision ?? 0) + 1;
        const savedPin = existing?.pinned ?? pinned;
        transaction.set(ref, { name, state: snapshot, revision, pinned: savedPin, updatedAt: serverTimestamp() });
        return { name, snapshot, revision, pinned: savedPin, savedAt: Date.now() };
      });
    },
    pinPlan(uid, key, pinned, groupId) {
      return updateDoc(documentFor(uid, key, groupId), { pinned });
    }
  };
}
