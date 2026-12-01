import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth, signInAnonymously} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore, doc, setDoc, serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyD-CkmjUa88s8EluE8syS8hJSWcM9iyHbo',
  authDomain: 'yogiwedding-e128d.firebaseapp.com',
  projectId: 'yogiwedding-e128d',
  appId: '1:340708089846:web:eb9a740153123993d471d7'
};
const app = initializeApp(firebaseConfig);
const guestApp = initializeApp(firebaseConfig, 'guest-rsvp');
const guestAuth = getAuth(guestApp);
const guestDb = getFirestore(guestApp);
export const auth = getAuth(app);
export const db = getFirestore(app);

export async function saveRsvp(data) {
  await Promise.all([auth.authStateReady(), guestAuth.authStateReady()]);
  const existingGuest = auth.currentUser?.isAnonymous ? auth.currentUser : null;
  const user = existingGuest || guestAuth.currentUser || (await signInAnonymously(guestAuth)).user;
  const rsvpDb = existingGuest ? db : guestDb;
  const status = data.attend.startsWith('Joy') ? 'Attending' : 'Declined';
  const count = parseInt(data.count, 10);
  await setDoc(doc(rsvpDb, 'rsvps', user.uid), {
    name: data.name.trim().slice(0, 120), phone: (data.phone || '').trim().slice(0, 40),
    side: data.side || '', status, count: status === 'Declined' ? 0 : Math.min(99, Math.max(1, count || 1)),
    meal: data.meal || '', arrival: data.arrival || '', note: (data.msg || '').slice(0, 1000),
    updatedAt: serverTimestamp()
  });
}
