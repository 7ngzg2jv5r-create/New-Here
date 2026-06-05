# New Here 📍

> Meet people and explore your new city. Week-one challenges, local place recommendations, and a social layer to connect with others who just moved.

---

## Deploy to Vercel in ~10 minutes

### Step 1 — Get the code onto GitHub

1. Go to [github.com](https://github.com) and sign in (or create a free account)
2. Click **New repository** → name it `new-here` → click **Create repository**
3. On your computer, open a terminal in this folder and run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/new-here.git
git push -u origin main
```

---

### Step 2 — Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New → Project**
3. Import your `new-here` repository
4. Vercel will auto-detect it as a Vite project — leave all settings as default
5. Before clicking Deploy, click **Environment Variables** and add:
   - Key: `VITE_ANTHROPIC_API_KEY`
   - Value: your Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com))
6. Click **Deploy**

Your app will be live at `https://new-here.vercel.app` (or similar) in about 60 seconds.

---

### Step 3 — Make it installable (PWA)

Once deployed, open the URL on your phone:
- **iPhone**: tap the Share button → "Add to Home Screen"
- **Android**: tap the browser menu → "Install app" or "Add to Home Screen"

It will appear on your home screen like a real app — full screen, no browser bar.

---

### Step 4 — Share it

Send the Vercel URL to people. That's it. No App Store needed.

Good places to share for early users:
- Local Facebook groups ("Just moved to Liverpool")
- Reddit: r/Liverpool, r/Manchester, r/MovingToUK etc.
- TikTok / Instagram with a screen recording

---

## Local development

```bash
npm install
cp .env.example .env.local
# Add your Anthropic API key to .env.local
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Tech stack

- **React 18** + Vite
- **Anthropic Claude API** — city place recommendations + AI chat replies
- **OpenStreetMap Nominatim** — reverse geocoding for location detection
- **vite-plugin-pwa** — makes it installable as a PWA
- **Vercel** — hosting + deployment

---

## Next steps after launch

- [ ] Add a real backend (Supabase) for user accounts + persistent messages
- [ ] Real push notifications
- [ ] More cities + user-submitted place reviews
- [ ] Convert to React Native (Expo) for App Store submission
