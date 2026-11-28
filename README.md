# CivicConnect – Civic Issues Reporting System

Citizens report local problems; administrators review, respond and resolve them.
Stack: HTML/CSS/JavaScript, Node.js, Express, SQLite (better-sqlite3), Multer, express-session, bcryptjs.

## 1. Folder structure

```
civicconnect/
├── package.json            # project info + dependency list
├── server.js               # starts Express, sessions, page guards, connects routes
├── database.js             # opens SQLite, creates tables, creates default admin
├── civicconnect.db         # created automatically on first run
├── middleware/
│   ├── auth.js             # requireLogin / requireCitizen / requireAdmin
│   └── upload.js           # Multer image validation (type + 3 MB limit)
├── routes/
│   ├── auth.js             # register, login, admin-login, logout, me
│   ├── complaints.js       # submit, my complaints, track by ID
│   ├── admin.js            # stats, list/search/filter, update status + response
│   └── public.js           # homepage stats + contact form
├── uploads/                # uploaded complaint images are saved here
└── public/                 # everything the browser opens
    ├── *.html              # 10 pages
    ├── css/style.css       # the whole theme
    ├── js/main.js          # navbar, footer, api() helper (used on every page)
    ├── js/*.js             # one script per page
    └── images/logo.svg
```

## 2. Run it in VS Code

1. Install Node.js LTS from nodejs.org (check with `node -v`).
2. In VS Code: File > Open Folder > choose `civicconnect`.
3. Open the terminal (Ctrl + `) and run:
   ```
   npm install
   npm start
   ```
4. Open http://localhost:3000 in your browser.
5. Stop the server with Ctrl + C. Use `npm run dev` to auto-restart when you edit code.

**Default admin:** `admin@civicconnect.com` / `Admin@123` (created on first run; change it in `database.js`).

If `npm install` fails on better-sqlite3, make sure you are on Node 18, 20 or 22 LTS and have internet access.

## 3. How the frontend connects to the backend

Pages call `api('/api/...')` from `public/js/main.js`, which uses `fetch`. Express serves the `public/` folder and the `/api/...` routes from the same address, so no extra setup is needed. The login is kept in a session cookie.

## 4. The database

SQLite is one file (`civicconnect.db`) created by `database.js`. To look inside it, install the VS Code extension "SQLite Viewer", then click the file. Or in the terminal (if sqlite3 is installed):
```
sqlite3 civicconnect.db "SELECT complaint_id, status FROM complaints;"
```
Tables: `users`, `complaints` (user_id links to users.id), `contact_messages`.
To reset everything, stop the server and delete `civicconnect.db` and the files in `uploads/`.

## 5. Testing

| # | Scenario | Steps | Expected result |
|---|----------|-------|-----------------|
| 1 | Registration | Register page: name "Asha", email asha@test.com, password Citizen@123 | Redirected to login with "Account created" message |
| 2 | Duplicate email | Register again with the same email | Red error: account already exists |
| 3 | Weak password | Register with a 5-character password | Error: at least 8 characters |
| 4 | Login | Log in with asha@test.com | Opens My Complaints; navbar shows "Log out (Asha)" |
| 5 | Wrong password | Log in with a wrong password | Error: incorrect email or password |
| 6 | Page protection | Logged out, open /report.html | Redirected to login |
| 7 | Submit complaint | Report page: category Road damage, title, 10+ character description, location, no image | Success screen with an ID like CC-2026-4F9A2C |
| 8 | Image upload | Submit another complaint with a JPG under 3 MB | Success; file appears in `uploads/`; image shows on the tracking page |
| 9 | Bad upload | Choose a .pdf or a file over 3 MB | Error message; nothing saved |
| 10 | My Complaints | Open My Complaints | Both complaints listed with status Pending; counters correct |
| 11 | Tracking | Track page: enter the ID | Timeline at "Received", details shown. Unknown ID shows "No complaint found" |
| 12 | Admin login | /admin-login.html with the default admin | Opens dashboard with stat cards |
| 13 | Citizen blocked | Citizen account on the admin login page | Error: not an administrator. Opening /admin-dashboard.html redirects to admin login |
| 14 | Search and filter | Dashboard: paste part of an ID; then filter by category/status | Table narrows to matching rows; Reset shows all |
| 15 | Status update | View a complaint, set In Progress, write a response, Save | Toast shown, stat cards update, badge changes |
| 16 | Mark resolved | Click "Mark as resolved" | Status Resolved; citizen's tracking page shows the full timeline and the response |
| 17 | Database storage | Open `civicconnect.db` | Rows in `users` (password_hash is scrambled, not plain text) and `complaints` |
| 18 | Admin API protection | While logged in as a citizen, open http://localhost:3000/api/admin/stats | JSON: `{"error":"Admins only."}` |

## 6. Deploying to Vercel

The repository is pre-configured for one-click Vercel deployment:

1. Push your project to **GitHub**.
2. Go to [vercel.com](https://vercel.com) and click **"Add New..." > "Project"**.
3. Import your GitHub repository.
4. Leave the Framework Preset as **"Other"** (or auto-detected).
5. (Optional) In **Environment Variables**, add:
   * `SESSION_SECRET` = any random secure string.
6. Click **Deploy**.

Vercel will automatically read `vercel.json`, route requests to `api/index.js`, serve all static files and UI pages, and initialize the SQLite database seamlessly.
