# 🏠 Roommate Manager

A web app for 6 roommates to manage household duties and tiffin voting.

## Features
- 📅 See today's and tomorrow's duty schedule (cooking, utensils, jadu-pocha)
- 🍱 Cooking pair posts tomorrow's tiffin menu
- ✅ Others vote yes/no on the tiffin
- 🔔 Notifications for your upcoming duties and menu announcements
- 🔄 Weekly rotation of tasks between pairs
- 📱 Mobile-friendly, works on all phones

---

## Setup (one-time, takes ~10 minutes)

### Step 1 — Create a Supabase project (free)
1. Go to [https://supabase.com](https://supabase.com) and sign up
2. Click **New Project**, give it a name (e.g. "roommate-manager"), set a password
3. Wait for it to provision (~1 min)

### Step 2 — Create the database tables
1. In your Supabase project, go to **SQL Editor → New Query**
2. Copy the contents of `supabase_setup.sql` and paste it in
3. Click **Run**

### Step 3 — Get your API keys
1. Go to **Settings → API**
2. Copy your **Project URL** and **anon/public key**

### Step 4 — Add keys to the app
Open `src/supabase.js` and replace:
```js
const SUPABASE_URL = "YOUR_SUPABASE_URL";       // paste Project URL here
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY"; // paste anon key here
```

### Step 5 — Customize your roommates and pairs
Open `src/data/initialData.js` and update:
- `ROOMMATES` — replace names with your actual roommate names
- `PAIRS` — set which roommate IDs are in each pair

### Step 6 — Run the app
```bash
npm install
npm start
```

### Step 7 — Deploy (so everyone can access on their phone)
Free options:
- **Vercel**: `npx vercel` (easiest)
- **Netlify**: drag the `build` folder to netlify.com
- **GitHub Pages**: `npm run build` then push

---

## How it works

| Tab | What it does |
|-----|-------------|
| 📅 Today | Shows who does what today |
| 🗓️ Tomorrow | Shows who does what tomorrow |
| 🍱 Tiffin | Cooking pair posts menu, others vote |

**Rotation**: Pairs rotate tasks every week automatically.

**Tiffin flow**:
1. Cooking pair opens the Tiffin tab and posts what they're making
2. The other 4 people see the menu and vote ✅ or ❌
3. Cooking pair can see how many people want it
