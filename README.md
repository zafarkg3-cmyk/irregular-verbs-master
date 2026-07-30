# 🏮 Irregular Verbs Master

An online, multiplayer, mobile-first quiz game that helps Uzbek-speaking
students memorize English irregular verbs. Every player registers with a
name and surname, plays a 10-question round against a 15-second-per-question
timer, and their score is saved to a **shared cloud database (Supabase)** —
so every player sees every other player on a live global leaderboard.

Built with **React + Vite + Tailwind CSS + Supabase**, packaged as an
installable **PWA** for Android — and pre-configured to become a real
`.apk`/`.aab` (see [**"Getting a real, installable Android app"**](#-getting-a-real-installable-android-app-apk--aab) below).

---

## ⚠️ Before you run it

This project was generated with all source files written by hand — `npm
install` has **not** been run and the build has **not** been verified in
this environment (no network access here). Before deploying, run it locally
or on Replit once (`npm install && npm run dev`) and fix anything your
environment's exact dependency versions surface. The three real setup steps
you must not skip are: **1)** create a Supabase project, **2)** run
`database/schema.sql`, **3)** put your Supabase keys in `.env`.

---

## 1. Create the cloud database (Supabase)

1. Go to [supabase.com](https://supabase.com) → create a free account → **New project**.
2. Once it's ready, open **SQL Editor** and paste the entire contents of
   [`database/schema.sql`](./database/schema.sql), then click **Run**.
   This creates the `players` table, `scores` table, the `leaderboard` view,
   Row Level Security policies, and turns on realtime updates for `scores`.
3. Open **Project Settings → API** and copy:
   - **Project URL**
   - **anon public** key

*(Prefer Firebase instead? Swap `src/database/*` for the Firebase SDK — the
`players.js` / `scores.js` function signatures are the only contract the
rest of the app depends on, so nothing else needs to change.)*

## 2. Configure the app

```bash
cp .env.example .env
```

Edit `.env`:

```
VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-ANON-PUBLIC-KEY
```

## 3. Run it

```bash
npm install
npm run dev
```

Open the printed local URL (or, on Replit, the webview) — the game runs on
`0.0.0.0:3000` so it's reachable from your phone on the same network too.

## 4. Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

The static, installable PWA output is written to `dist/`.

---

## 📁 Project structure

```
src/
  components/     Reusable UI pieces (Button, Card, OptionButton, TimerRing...)
  pages/          Register, Game, Result, Leaderboard — one file per screen
  database/       Supabase client + players.js / scores.js cloud functions
  data/           verbs.js — the irregular verb list + question generator
  hooks/          useTimer, useSound, usePlayer
database/
  schema.sql      Run this once in Supabase's SQL Editor
public/
  icons/          PWA app icons
resources/
  icon.png        Master 1024×1024 icon — source for native Android icons
  splash.png      Master splash screen — source for the native splash screen
capacitor.config.json   Native Android app config (see "Getting a real app" below)
```

## ➕ Adding more irregular verbs

Open `src/data/verbs.js` and add a line to the `VERBS` array:

```js
{ en: "hold", uz: "ушлаб турмоқ" },
```

That's it — the question generator, distractor logic, and everything else
automatically includes it.

## 🎮 How a round works

- 10 random questions per game, 15 seconds each (⏱ shown as a glowing ring).
- Uzbek Cyrillic word shown → pick the matching English irregular verb from
  4 shuffled options.
- Correct answer: **+1 point, +1 coin**, green pulse animation, chime sound.
- Wrong answer or time-out: **0 points**, red shake animation, buzz sound.
- After the last question, the result (score / coins / correct / wrong) is
  written to Supabase and the player sees a results screen, then can jump
  straight to the live global leaderboard.

## 🏆 Leaderboard

Reads the `scores` table sorted by highest score, and subscribes to
Supabase Realtime — so if another player finishes a game while you're
looking at the leaderboard, it updates automatically with no refresh.

---

## 🚀 Deploying on Replit

1. Create a new Replit → **Import from GitHub** (or upload this folder).
2. Replit auto-detects Node; if it doesn't run `npm install` for you, open
   the Shell tab and run it yourself.
3. Add your Supabase keys as **Replit Secrets** (`Tools → Secrets`), using
   the same names as `.env.example` — Vite reads them the same way at build
   time on Replit as it does locally.
4. Set the run command to `npm run dev` (already configured to bind
   `0.0.0.0:3000`, which is what Replit's webview needs).
5. For a public production deploy, use Replit's **Deploy** button, or run
   `npm run build` and serve the `dist/` folder as a static site (Replit's
   "Static Deployment" option is a good fit — no server code is needed).

## 📱 Installing on Android (PWA)

Once deployed to any HTTPS URL (Replit deployment, Vercel, Netlify, etc.):

1. Open the URL in **Chrome for Android**.
2. Tap the **⋮** menu → **Add to Home screen** / **Install app**.
3. The game installs with its own icon, opens full-screen, and works
   offline for gameplay screens (only registering, saving scores, and the
   leaderboard need an internet connection, since those talk to Supabase).

---

## 📦 Getting a real, installable Android app (.apk / .aab)

There are two ways to turn this into an app your students can install
without going through a browser. Both start the same way — **deploy the
built site to an HTTPS URL** (Replit Deploy, Vercel, or Netlify all have
free tiers and take a couple of minutes):

```bash
npm run build      # produces dist/
```
then deploy that `dist/` folder (or point the host at this repo and let it
run `npm run build` for you).

### Option A — Zero-code, fastest (recommended to start)

1. Go to **[pwabuilder.com](https://www.pwabuilder.com/)**.
2. Paste your deployed site's URL and click **Start**.
3. PWABuilder reads `manifest.webmanifest` (already configured — icons,
   name, colors are all set) — click through to **Package for Stores → Android**.
4. Download the generated **.apk** (install directly on any Android phone —
   enable "install unknown apps" once) or **.aab** (upload to Google Play
   Console to publish for real).

No Android Studio, no native code, nothing in this repo needs to change —
it uses the manifest and icons already included.

### Option B — Native project via Capacitor (more control, needed for deep native features)

This repo is already pre-configured for [Capacitor](https://capacitorjs.com/)
(`capacitor.config.json`, plus a source icon/splash in `resources/`). This
path requires **Android Studio** and the **Android SDK** installed locally
— it won't run inside this sandbox, but every config file is ready to go:

```bash
npm install
npm run build              # build the web app into dist/
npm run android:add        # adds the android/ native project + generates
                            # all icon/splash sizes from resources/icon.png
                            # and resources/splash.png, then syncs
npm run android:open       # opens the project in Android Studio
```

From Android Studio: **Build → Generate Signed Bundle / APK**, follow the
prompts to create a signing key, and you'll get a real `.apk`/`.aab` you can
install with `adb install` or upload to the Play Store.

Whenever you change the web app afterwards, re-sync instead of re-adding:

```bash
npm run android:sync
```

Before publishing, open `capacitor.config.json` and change `appId` from
`uz.irregularverbs.master` to your own reverse-domain identifier — it can't
be changed later without publishing as a new app.

---

## 🔊 Sound & 🎨 design notes

- Sound effects are synthesized with the Web Audio API (no external audio
  files), so the app stays small and works offline.
- Palette: deep indigo night sky + glowing gold "lantern" accents, with
  teal for correct answers and coral for wrong ones. Fonts: **Baloo 2**
  (playful display face, full Cyrillic support) and **Nunito** (body text,
  also Cyrillic-capable) so Uzbek text renders exactly as designed.
