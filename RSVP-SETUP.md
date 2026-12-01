# Yogesh & Nikita guest desk

Open `/guests.html` on the wedding site. Try demo uses fictional guests and keeps changes in page memory.

## Activate the real guest list

1. In Firebase project `yogiwedding-e128d`, create a Firestore database in production mode if it does not exist. Enable Google and Anonymous in Authentication. Add the wedding site's domain under Authentication → Settings → Authorized domains.
2. Check whether the project already has collections and rules. The supplied rules default to deny. If the project hosts other data, merge the wedding rules into the existing rules before deployment. Deploy with `firebase deploy --only firestore:rules --project yogiwedding-e128d` from this checkout, using a Firebase project administrator account.
3. Have each organizer sign in at `/guests.html`. Find their UID in Firebase Authentication and create an empty document at `organizers/{uid}` in the Firestore console. Repeat for each organizer. Sign in again and verify access.
4. Set `onlineRsvpEnabled` in `rsvp-settings.js` to `true` and deploy. Submit a test RSVP through a guest invitation, check that it appears in the organizer dashboard, and remove the test entry.
5. Confirm in an incognito window that guests cannot read the records and that a Google account without an organizer document cannot open them.

Online RSVP submissions require anonymous authentication and can write one document per anonymous account. Repeat submissions from that same account replace the response. Guests using different browsers may appear as separate records. Previously sent WhatsApp replies can be entered manually. WhatsApp remains available on the invitations. Organizers can add, edit, delete and export records. Exports contain personal information and should be shared only with authorized organizers.
