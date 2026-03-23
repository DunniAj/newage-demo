# New Age Investor Demo — Deployment Guide

This is your New Age investor demo, ready to deploy to the web.
Once live, anyone with the link can view it — no Claude account needed.

---

## What's In This Folder

| File/Folder | What it is |
|---|---|
| `src/App.jsx` | The full demo — all the visuals, animations, WhatsApp sim |
| `src/index.js` | Tells the browser where to start |
| `public/index.html` | The blank web page the demo loads into |
| `package.json` | The list of tools the demo needs to run |
| `vercel.json` | Instructions for Vercel on how to build it |

---

## How to Deploy (Step by Step — No Tech Experience Needed)

### STEP 1 — Create a free GitHub account
> GitHub is where you store your code online. Think of it like Google Drive for code.

1. Go to **github.com**
2. Click **Sign up**
3. Enter your email, create a password, choose a username
4. Verify your email and complete signup

---

### STEP 2 — Create a new repository (a folder on GitHub)
> A repository is just a project folder stored online.

1. Once logged in, click the **green "New"** button on the left side
2. Name it: `newage-demo`
3. Make sure it's set to **Public** (so Vercel can read it)
4. Click **Create repository**

---

### STEP 3 — Upload your files to GitHub
> This puts your demo code online so Vercel can find it.

1. On your new repository page, click **"uploading an existing file"** (you'll see this link in the middle of the page)
2. Drag and drop **all the files and folders** from this zip onto that page
3. Scroll down and click **"Commit changes"** (green button)
4. Your files are now on GitHub ✅

---

### STEP 4 — Create a free Vercel account
> Vercel takes your code from GitHub and turns it into a live website.

1. Go to **vercel.com**
2. Click **Sign Up**
3. Choose **"Continue with GitHub"** — this links your accounts automatically

---

### STEP 5 — Deploy your demo on Vercel
> This is the moment your demo goes live on the internet.

1. Once inside Vercel, click **"Add New Project"**
2. You'll see your `newage-demo` repository listed — click **"Import"**
3. Vercel will detect the settings automatically (thanks to `vercel.json`)
4. Click **"Deploy"**
5. Wait about 60–90 seconds ⏳
6. Vercel gives you a live URL — something like:
   ```
   newage-demo.vercel.app
   ```
7. Click it — your demo is live! 🎉

---

### STEP 6 — Share it
Copy your Vercel URL and send it to anyone:
- Investors via email or WhatsApp
- Collaborators to review
- Anyone, anywhere — works on phone and desktop

---

## Updating the Demo Later

If you want to change something (e.g. update the funding ask, add a slide):
1. Come back to Claude and ask for the change
2. Download the updated `App.jsx` file
3. Go to your GitHub repository
4. Click on `src/App.jsx` → click the **pencil edit icon** → paste the new code → click **Commit**
5. Vercel automatically detects the change and re-deploys within 60 seconds ✅

---

## Need Help?

If you get stuck at any step, take a screenshot of where you are and share it with Claude — I can walk you through it.

---

*New Age — National Prediction Intelligence Network*
*Investor Demo — Confidential*
