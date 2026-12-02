import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth, initializeAuth, inMemoryPersistence, signInAnonymously} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore, doc, setDoc, serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyD-CkmjUa88s8EluE8syS8hJSWcM9iyHbo',
  authDomain: 'yogiwedding-e128d.firebaseapp.com',
  projectId: 'yogiwedding-e128d',
  appId: '1:340708089846:web:eb9a740153123993d471d7'
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Each new form owns one anonymous identity, as required by the deployed
// rsvps/{uid} rules. Edits and retries of that form reuse the same identity.
const responses = new WeakMap();
export async function saveRsvp(data, response = data) {
  let context = responses.get(response);
  if (!context) {
    const guestApp = initializeApp(firebaseConfig, 'guest-rsvp-' + crypto.randomUUID());
    const guestAuth = initializeAuth(guestApp, {persistence: inMemoryPersistence});
    context = {guestAuth, rsvpDb: getFirestore(guestApp), login: null};
    responses.set(response, context);
  }
  if (!context.login) {
    context.login = signInAnonymously(context.guestAuth).catch(error => {
      context.login = null;
      throw error;
    });
  }
  const {user} = await context.login;
  const {rsvpDb} = context;
  const status = data.attend.startsWith('Joy') ? 'Attending' : 'Declined';
  const count = parseInt(data.count, 10);
  await setDoc(doc(rsvpDb, 'rsvps', user.uid), {
    name: data.name.trim().slice(0, 120), phone: (data.phone || '').trim().slice(0, 40),
    side: data.side || '', status, count: status === 'Declined' ? 0 : Math.min(99, Math.max(1, count || 1)),
    meal: data.meal || '', arrival: data.arrival || '', note: (data.msg || '').slice(0, 1000),
    updatedAt: serverTimestamp()
  });
}
