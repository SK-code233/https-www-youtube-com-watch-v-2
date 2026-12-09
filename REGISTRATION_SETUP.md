# Trip registration setup

The trip pages collect a name, email, party size, and parent/guardian confirmation. They do not take payment or confirm a booking.

## Receive registrations with Formspree

1. Have the trip organizer create a Formspree form using an agency-controlled account.
2. Set its notification recipient to a dedicated trip inbox that the organizer (and an appropriate adult) can access.
3. Copy `.env.example` to `.env.local` and replace `REPLACE_WITH_FORM_ID` with the form ID from Formspree's integration page.
4. Restart the Vite server. Each registration will be emailed to the configured recipient; the trip name is included in the submission.

The `VITE_REGISTRATION_ENDPOINT` is a public form URL, not a secret key. Never put a private API key or personal password in a `VITE_` variable.

## No-code alternative

Use Google Forms, link its responses to a Google Sheet, and enable email notifications for new responses. Share that sheet only with the people organizing the trip. The trip pages still need a form endpoint before their built-in registration form can send submissions.
