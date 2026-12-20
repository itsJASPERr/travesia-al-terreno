import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { collection, doc, getFirestore, onSnapshot, runTransaction, serverTimestamp, updateDoc } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

export function connectFirebase(config) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const database = getFirestore(app);
  const google = new GoogleAuthProvider();
  const collectionFor = (uid) => collection(database, 'users', uid, 'plans');
  const documentFor = (uid, key) => doc(collectionFor(uid), `plan-${encodeURIComponent(key)}`);

  return {
    observeAccount(onChange, onError) {
      return onAuthStateChanged(auth, onChange, onError);
    },
    signIn() { return signInWithPopup(auth, google); },
    signOut() { return signOut(auth); },
    watchPlans(uid, onChange, onError) {
      return onSnapshot(collectionFor(uid), (snapshot) => {
        onChange(snapshot.docs.map((plan) => {
          const { name, state, revision, pinned, updatedAt } = plan.data({ serverTimestamps: 'estimate' });
          return { name, snapshot: state, revision, pinned, savedAt: updatedAt?.toMillis() ?? 0 };
        }));
      }, onError);
    },
    savePlan(uid, key, { name, snapshot, expectedRevision, pinned = false }) {
      const ref = documentFor(uid, key);
      return runTransaction(database, async (transaction) => {
        const existing = (await transaction.get(ref)).data();
        if ((existing?.revision ?? null) !== expectedRevision) return null;
        const revision = (expectedRevision ?? 0) + 1;
        const savedPin = existing?.pinned ?? pinned;
        transaction.set(ref, { name, state: snapshot, revision, pinned: savedPin, updatedAt: serverTimestamp() });
        return { name, snapshot, revision, pinned: savedPin, savedAt: Date.now() };
      });
    },
    pinPlan(uid, key, pinned) {
      return updateDoc(documentFor(uid, key), { pinned });
    }
  };
}
