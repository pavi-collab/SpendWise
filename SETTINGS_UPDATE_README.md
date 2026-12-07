# SpendWise Settings Update

This version adds user-specific settings stored in MongoDB:
- Monthly budget
- Display currency (formatting only; no exchange-rate conversion)
- Light/dark appearance

The Preferences form sends authenticated PATCH requests to `/api/auth/preferences`.
The backend validates the submitted values and stores them on the signed-in user's MongoDB document.

## Apply / run
1. Back up your existing SpendWise folder.
2. Extract this project ZIP.
3. Copy your existing `server/.env` and `client/.env` into the corresponding folders if you already have them. Do not share or commit these files.
4. In the server terminal: `cd server && npm install && npm run dev`
5. In the client terminal: `cd client && npm install && npm run serve`
6. Open the Vite URL shown in the client terminal and visit Settings.

If replacing files in an existing project instead of replacing the whole folder, preserve your `.env` files and use the updated files from this ZIP.
