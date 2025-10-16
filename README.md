# DriveON Pro — React SPA (Vite + Tailwind) + Email Backend

A sleek, modern React app with:
- Home, Find, Request, Admin (hash routing — no extra deps)
- Admin password: `Flaviowrotethis22`
- Request form posts to a Google Apps Script backend that emails `hello@driveonpro.com`
- Admin can add/edit/delete listings locally; import/export JSON

## Quick start
```
npm install
npm run dev
```
Open http://localhost:5173

## Build & deploy
```
npm run build
```
Deploy `dist/` to Netlify/Vercel/Cloudflare/etc.

## Wire the email backend
1) Go to https://script.google.com → New Project → paste `backend/Code.gs`
2) (Optional) change `TOKEN` and `DEST_EMAIL`
3) Deploy → Web App → Anyone with link → copy **Web App URL**
4) Open `src/ui/Request.jsx` and set:
```js
const WEB_APP_URL = "PASTE_APPS_SCRIPT_WEB_APP_URL_HERE"
```
5) Build & deploy.

## Manage listings
- **Find** reads from LocalStorage (seed includes 1 listing).  
- Use **Admin** (`#manage`) to add/edit/delete.  
- Export/Import JSON for backup or bulk edits.  
- (Optional) we can connect a Google Sheet + CSV endpoint later for live shared data.
