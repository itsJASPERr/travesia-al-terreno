import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { arrayRemove, arrayUnion, collection, doc, getDocFromServer, getFirestore, onSnapshot, query, runTransaction, serverTimestamp, setDoc, updateDoc, where, writeBatch } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

export function connectFirebase(config) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const database = getFirestore(app);
  const google = new GoogleAuthProvider();
  const groups = collection(database, 'groups');
  const invitations = collection(database, 'groupInvitations');
  const invitationRef = ({ groupId, email }) => doc(invitations, `${groupId}:${email}`);
  const pendingInvitation = (group, email) => ({ groupId: group.id, groupName: group.name, ownerUid: group.ownerUid, email,
    attempt: crypto.randomUUID(), status: 'pending', createdAt: serverTimestamp() });
  const openSharingRef = (groupId) => doc(database, 'groupOpenSharing', groupId);
  const openInvitationRef = (token) => doc(database, 'groupOpenInvitations', token);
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
    removeGroupMember(groupId, email) {
      return updateDoc(doc(groups, groupId), { memberEmails: arrayRemove(email) });
    },
    watchInvitations(field, value, onChange, onError) {
      return onSnapshot(query(invitations, where(field, '==', value)), { includeMetadataChanges: true }, (snapshot) => {
        if (!snapshot.metadata.hasPendingWrites) onChange(snapshot.docs.map((entry) => entry.data()));
      }, onError);
    },
    async createInvitation(group, email) {
      const invite = pendingInvitation(group, email);
      await setDoc(invitationRef(invite), invite);
      return invite;
    },
    async reactivateInvitation(group, previous) {
      const ref = invitationRef(previous);
      const isSameRevoked = (current) => current?.status === 'revoked' && current.attempt === previous.attempt;
      try {
        return await runTransaction(database, async (transaction) => {
          const current = (await transaction.get(ref)).data();
          if (!isSameRevoked(current)) return null;
          const invite = pendingInvitation(group, current.email);
          transaction.set(ref, invite);
          return invite;
        });
      } catch (error) {
        if (error.code === 'permission-denied' && !isSameRevoked((await getDocFromServer(ref)).data())) return null;
        throw error;
      }
    },
    revokeInvitation(invite) {
      return updateDoc(invitationRef(invite), { attempt: invite.attempt, status: 'revoked' });
    },
    respondToInvitation(invite, accept) {
      const batch = writeBatch(database);
      batch.update(invitationRef(invite), { attempt: invite.attempt, status: accept ? 'accepted' : 'declined' });
      if (accept) batch.update(doc(groups, invite.groupId), { memberEmails: arrayUnion(invite.email) });
      return batch.commit();
    },
    watchOpenSharing(groupId, onChange, onError) {
      return onSnapshot(openSharingRef(groupId), { includeMetadataChanges: true }, (snapshot) => {
        if (!snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites) onChange(snapshot.data()?.token ?? null);
      }, onError);
    },
    createOpenInvitation(group) {
      const ref = openSharingRef(group.id);
      return runTransaction(database, async (transaction) => {
        const existing = await transaction.get(ref);
        if (existing.exists()) return existing.data().token;
        const token = crypto.randomUUID();
        transaction.set(openInvitationRef(token), { groupId: group.id, groupName: group.name, ownerUid: group.ownerUid });
        transaction.set(ref, { token });
        return token;
      });
    },
    revokeOpenInvitation(groupId, token) {
      const ref = openSharingRef(groupId);
      return runTransaction(database, async (transaction) => {
        const current = await transaction.get(ref);
        if (!current.exists()) return true;
        if (current.data().token !== token) return false;
        transaction.delete(openInvitationRef(token));
        transaction.delete(ref);
        return true;
      });
    },
    watchOpenInvitation(token, onChange, onError) {
      return onSnapshot(openInvitationRef(token), { includeMetadataChanges: true }, (snapshot) => {
        if (!snapshot.metadata.fromCache) onChange(snapshot.exists() ? { ...snapshot.data(), token } : null);
      }, onError);
    },
    acceptOpenInvitation({ groupId, groupName, ownerUid, token }, email, previous) {
      const invite = { groupId, groupName, ownerUid, email, attempt: previous?.attempt ?? crypto.randomUUID(),
        status: 'accepted', createdAt: serverTimestamp(), openToken: token };
      const batch = writeBatch(database);
      batch.set(invitationRef(invite), invite);
      batch.update(doc(groups, groupId), { memberEmails: arrayUnion(email) });
      return batch.commit();
    },
    watchPlans(uid, onChange, onError, groupId, { pinnedOnly = false } = {}) {
      const plans = collectionFor(uid, groupId);
      const source = pinnedOnly ? query(plans, where('pinned', '==', true)) : plans;
      return onSnapshot(source, { includeMetadataChanges: true }, (snapshot) => {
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
