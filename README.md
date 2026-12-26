# A Little Christmas Gift For You 🎀

A dreamy, interactive **Sweet Pink Christmas Wonderland** built with React, Vite, Framer Motion, and Lucide React.

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Deploy Online (Open on Every Device)

This repository includes an automatic GitHub Pages workflow at `.github/workflows/deploy.yml` and uses relative Vite paths (`base: './'`).

1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Wait for the workflow in the **Actions** tab to finish — your gift will be live at `https://zenlxinq.github.io/xmas/` on mobile, tablet, and desktop.

You can also deploy directly to Vercel or Netlify with zero extra config.

## How to Personalize Your Gift

Everything customizable lives neatly inside `src/data/`:

- **`src/data/config.js`** — Names, welcome greeting, cozy room message, love letter text, secret password & hint, music player path/title, and final message.
  - Default secret password: `snow`
- **`src/data/memories.js`** — Polaroid scrapbook cards, captions, dates, stickers, and categories. Drop your own photos into `src/assets/` and swap the imports at the top of the file.
- **`src/data/questions.js`** — The 5 romantic quiz questions, options, correct answers, and sweet feedback messages.
- **`src/data/gifts.js`** — The 3 interactive surprise gift boxes (sweet note, special photo, and golden date voucher).

### Custom Background Music
By default, the floating music player plays a delicate built-in Web Audio Christmas music box melody after the recipient taps to open the gift (unlocked synchronously for iOS Safari & mobile browsers). To use your own MP3:
1. Place the file at `public/music/christmas-song.mp3`
2. Set `music.src: '/music/christmas-song.mp3'` (or `'./music/christmas-song.mp3'` for GitHub Pages subpaths) inside `src/data/config.js`.
