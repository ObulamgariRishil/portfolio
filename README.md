# Rishil's Portfolio

Personal portfolio website for Rishil — a 9th-grade student who loves programming and game development.

## What this repo contains
- `index.html` — main site
- `style.css` — styles and responsive layout
- `script.js` — interactions, animations, and modals
- `server.js` — minimal Express backend for contact form (uses nodemailer)
- `package.json` — dependencies and start script
- `assets/` — images and placeholders

## Run locally
1. Install Node.js (v16+ recommended).
2. From the project root run:

```powershell
npm install
```

3. (Optional) Set environment variables for email (recommended):

```powershell
$env:PORT = "3000"
$env:EMAIL_USER = "rishilgamez@gmail.com"
$env:EMAIL_PASS = "<your-app-password>"
```

4. Start the server:

```powershell
npm start
```

5. Open `http://localhost:3000` in your browser.

## GitHub
Create a new repository on GitHub, then add it as a remote and push:

```powershell
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Notes
- Add a real Gmail app password in an environment variable for the contact form.
- Do not commit sensitive credentials.

## Contact
- Email: rishilgamez@gmail.com
- Discord: that_ryguy
