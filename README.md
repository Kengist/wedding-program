# MYCHOICE 2026

Digital wedding programme for Ada Echa and Iyke Afams.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Guests do not sign in. The order of service, hymns and readings are bundled with the app, so they stay available offline after the first visit. When Firebase is connected, an online visit loads the saved programme and keeps a copy on the phone.

## Editing the programme

Open `/admin` after Firebase is configured. The page signs in an existing admin user. It does not create accounts.

1. Create a new Firebase project for this programme.
2. Enable Authentication with Email/Password, and create one admin user.
3. Create a Firestore database.
4. Copy `.env.example` to `.env` and paste the web app config. Restart the dev server.
5. Copy `.firebaserc.example` to `.firebaserc`, or run `firebase use --add` and choose the new project.
6. Deploy the rules: `firebase deploy --only firestore:rules`.
7. Sign in at `/admin` and choose **Save the programme already in the app**. Later edits use **Save programme**.

The Wedding tab changes the welcome page, details page and countdown. Wording inside the order of service is edited on the Sections tab. Hymn text is edited on the Hymns tab.

To publish the site: `npm run build`, then `firebase deploy --only hosting`.
