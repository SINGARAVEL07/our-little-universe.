# Our Little Universe

An immersive, interactive romantic journey built as a static React + Vite + TypeScript + Tailwind CSS + Framer Motion web app.

It contains **8 connected chapters**, an **interactive illustrated Universe Map**, a **scalable 100–300+ photo Memory Garden**, **7 wax-sealed handwritten letters**, **6 interactive mini-games**, a **Roasting Department**, a **hidden Secret Room** with 6 Easter eggs, an **editable Bucket List**, and **optional audio controls** — all personalised from two simple data files.

---

## Project Structure

```text
OUR LITTLE UNIVERSE/
├── .github/workflows/deploy.yml   # GitHub Pages auto-deploy workflow
├── .gitignore
├── index.html                     # Fonts & metadata (noindex, nofollow)
├── package.json
├── tailwind.config.js             # Pastel storybook colour & font system
├── tsconfig.json
├── vite.config.ts
├── public/
│   ├── photos/
│   │   ├── story/                 # Timeline milestone photos
│   │   ├── memories/              # Everyday & favourite memories
│   │   ├── adventures/            # Trips & outings
│   │   ├── funny/                 # Silly photos & screenshots
│   │   ├── favourites/            # Favourite pictures of her
│   │   └── special/               # Celebrations & Secret Room photo
│   ├── music/                     # Optional MP3 tracks
│   └── illustrations/             # Optional custom illustrations
└── src/
    ├── App.tsx                    # Main tour state & chapter transitions
    ├── index.css                  # Paper textures, washi tape, stationery lines
    ├── main.tsx                   # React root with MotionConfig (reduced motion)
    ├── types.ts                   # TypeScript content schemas
    ├── data/
    │   ├── config.ts              # ★ EDIT NAMES, DATES, STORIES, LETTERS, JOKES, QUIZ
    │   └── photos.ts              # ★ EDIT PHOTO MANIFEST (100–300+ photos)
    ├── hooks/
    │   ├── useAudio.ts            # Optional background MP3 + Web Audio chimes
    │   └── useProgress.ts         # localStorage progress, favourites & bucket list
    ├── utils/
    │   └── sound.ts               # Soft procedural UI sound effects
    ├── components/
    │   ├── AudioControl.tsx       # Floating music pill (never autoplays)
    │   ├── ChapterFooterNav.tsx   # Previous / Complete / Next chapter bar
    │   ├── Illustrations.tsx      # Storybook clouds, flowers, stars, cottage SVG
    │   ├── PhotoFrame.tsx         # Lazy-loading photo + pastel fallback placeholder
    │   ├── TourNavigation.tsx     # Persistent chapter pill, dots & map button
    │   └── UniverseMapModal.tsx   # Interactive illustrated atlas & progress bar
    └── chapters/
        ├── Chapter01Entrance.tsx
        ├── Chapter02Story.tsx
        ├── Chapter03MemoryGarden.tsx
        ├── Chapter04Roasting.tsx
        ├── Chapter05Letters.tsx
        ├── Chapter06Games.tsx
        ├── Chapter07SecretRoom.tsx
        └── Chapter08Finale.tsx
```

---

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

---

## How to Personalise

### 1. Names & Important Dates
Open `src/data/config.ts` and edit `COUPLE_CONFIG`:
- `yourName`
- `herName`
- `herNickname`
- `anniversaryDate`
- `entranceQuote`, `entranceWarning`, `entranceButton`

### 2. Stories, Letters, Jokes, Quiz, Secret Room & Bucket List
Everything lives in `src/data/config.ts`. Search for `[Replace` to jump straight to every placeholder:
- `STORY_MILESTONES` — Chapter 02 timeline entries
- `TEASING_MESSAGES`, `COMPLAINT_CARDS`, `PRETEND_HATE_ITEMS`, `LIKELY_TO_QUESTIONS`, `GIRLFRIEND_REPORT_STATS` — Chapter 04
- `LOVE_LETTERS` — Chapter 05 sealed envelopes
- `QUIZ_QUESTIONS`, `WHO_SAID_IT_ITEMS`, `THIS_OR_THAT_ITEMS` — Chapter 06
- `SECRET_EGGS`, `SECRET_UNLOCKED_MESSAGE` — Chapter 07
- `FINALE_LETTER`, `BUCKET_LIST_ITEMS` — Chapter 08

### 3. Adding Photographs (100–300+ supported)
1. Place your images into the matching subfolder under `public/photos/`:
   - `public/photos/story/`
   - `public/photos/memories/`
   - `public/photos/adventures/`
   - `public/photos/funny/`
   - `public/photos/favourites/`
   - `public/photos/special/`
2. Register each photo in `src/data/photos.ts` inside the `PHOTOS` array using a relative path like `./photos/memories/beach-sunset.jpg`.
3. For best performance with 100–300+ photos, resize huge camera originals to ~1600px wide (JPEG or WebP, ~80% quality). The Memory Garden automatically lazy-loads images and batches rendering 24 at a time.
4. Any photo whose file is missing renders gracefully as a soft pastel illustrated placeholder Polaroid.

### 4. Adding Optional Background Music
1. Place MP3 file(s) in `public/music/` (e.g. `public/music/our-song.mp3`).
2. Update `MUSIC_CONFIG.tracks` in `src/data/config.ts`.
3. Music **never** autoplays unexpectedly — visitors can toggle Play/Pause, Mute, Next Track, and gentle UI chimes from the floating Music pill.

---

## GitHub Deployment

1. Initialize Git (if not already initialized):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Our Little Universe"
   git branch -M main
   ```
2. Create a repository on GitHub and push:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repo go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
4. Every push to `main` automatically builds and deploys via `.github/workflows/deploy.yml`.

### Updating After Adding Photos
```bash
git add public/photos src/data/photos.ts src/data/config.ts
git commit -m "Add new memories"
git push
```

---

## Privacy & Access Control (Important!)

- A **private GitHub repository** does **NOT** automatically make a GitHub Pages website private on free/standard plans — GitHub Pages URLs are publicly reachable if someone discovers the URL.
- **Do NOT** rely on a hidden URL or a client-side JavaScript password as real security for private photographs.
- To genuinely restrict access to just the two of you, host the built static site (`dist/`) behind real edge authentication, such as:
  - **Cloudflare Pages + Cloudflare Access (Zero Trust)** — free tier supports up to 50 users, lets you allow only specific email addresses via one-time passcode login, and keeps your GitHub repo private.
  - **Netlify Password Protection / Auth** (paid feature) or **Vercel Authentication**.
- This app includes `<meta name="robots" content="noindex, nofollow" />`, uses zero external analytics, zero external image hosting, and zero exposed API keys.

---

## Testing Checklist

- [ ] Open Chapter 01, click the door, verify hinge animation and welcome notice.
- [ ] Open the Universe Map modal and jump between chapters; verify progress bar updates.
- [ ] Open Chapter 02 milestones, flip Previous/Next pages, and reveal the bonus surprise note.
- [ ] Test Chapter 03 Memory Garden: search, collection tabs, Polaroid/Masonry toggle, favourites, Random Memory, and full-screen viewer arrow keys.
- [ ] Test Chapter 04 Roasting Dept: Roast generator, Complaint stamps, Pretend-Hate flip cards, Who Is More Likely To votes, and Girlfriend Report re-animation.
- [ ] Open all 7 envelopes in Chapter 05 and confirm the Read badge updates.
- [ ] Play each of the 6 mini-games in Chapter 06 (Quiz, Who Said It, Guess the Memory, This or That, Scored Likely To, and Memory Match Easy/Medium/Hard).
- [ ] Discover at least 3 Easter eggs in Chapter 07 and unlock the hidden vault message.
- [ ] Check off and add a custom item in Chapter 08 Bucket List, then click **Read one last thing.**
- [ ] Toggle Music pill, Mute, and Interaction Chimes (verify no console errors when MP3 files are missing).
- [ ] Resize to mobile width (375px) to confirm zero horizontal overflow and comfortable touch targets.
