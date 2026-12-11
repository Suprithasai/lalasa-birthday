# Happy 25th Birthday, Babeee! 🎂💗 | 7 Years, 7 Surprises

A magical, emotional, Pinterest-inspired interactive 25th birthday surprise website created for your girl best friend, **Lalasa** (affectionately called **Babeee**, **Ammayi**, **Nana**, and **Bangaram**), celebrating her birthday on **December 24, 2026** and honoring seven unforgettable years of friendship.

---

## 💗 Name & Nickname Rules Implemented

- **Babeee**: Used as the primary affectionate nickname throughout headings, warm greetings, buttons, and emotional letters.
- **Lalasa**: Used occasionally and purposefully in meaningful moments (e.g., the opening birthday greeting, the scrapbook caption, and the final emotional letter).
- **Ammayi**: Spelled accurately with double 'm' and ending with 'i'.
- **Nana** & **Bangaram**: Sprinkled naturally throughout the surprises to capture your intimate, playful bond.

---

## ✨ Magical Opening Experience

- **Dreamy Birthday Splash Screen 🌸**:
  - Welcomes Lalasa upon first opening the site with a glowing pastel aura, floating sparkles, and a gentle bouncing letter envelope (`💌`).
  - Clean handwritten title: *“Loading Magic... 💖”* and *“For My Babeee ♡”*.
  - Sleek capsule glassmorphic progress bar (`0%` to `100%`) with rotating friendship messages:
    - *“Gathering 7 years of laughter & memories... 🌸”*
    - *“Baking 25 sweet wishes with endless love... 🎂”*
    - *“Wrapping special surprises for my Babeee... 🧸”*
    - *“Sprinkling magic for Ammayi & Bangaram... ✨”*
    - *“Ready for you, Nana! Opening your world... 🤍”*
  - Top-right **“Open Surprises ✨”** skip button to enter immediately.
  - Smooth blur & scale fade-out transition with celebratory confetti burst into Surprise 1.
  - Can be replayed anytime via the **“Replay Splash Screen ✨”** button in the finale section!

---

## 🎁 Exactly Seven Sequential Surprises

1. **Surprise 1 — A Little Letter for My Babeee 💌**
   - Soft blush & cream atmosphere with floating hearts and flower petals.
   - Interactive cream envelope that flips open its flap to unfold your warm 25th birthday opening letter.
   - Live Countdown to **December 24, 2026** synced dynamically to the visitor's local timezone.
2. **Surprise 2 — Our Scrapbook of 16 Memories (7 Years of Us) 📸**
   - **16 Preloaded Polaroid Memories**: All 16 real photos (`bestie 1.png` through `Bestie 16.png`) are preloaded and displayed in handcrafted polaroid frames with custom titles, washi tape, and heartfelt captions.
   - **Category Filter Tabs**: Switch between *All 16 Memories 📸*, *7 Milestone Years 🗓️*, and *Sweet Memories & Laughs 💖*.
   - **Photo Zoom Lightbox**: Click any polaroid image to open a full-screen romantic lightbox modal with high-resolution view, tag, and caption.
   - **Client-Side Safe Customization**: Each card features a *Change* file picker and a *Reset* button that restores the original photo without any external uploads.
   - Heading: *“Seven years of friendship, and you still feel like home, Babeee. 🤍”*
3. **Surprise 3 — Our Little Nicknames 🎀**
   - Four pastel cards with 3D flip animations:
     - **BABEEE 💗**: *“My favorite person to annoy, laugh with, and love endlessly.”*
     - **AMMAYI 🌷**: *“A little word that carries so much of our bond and so many feelings.”*
     - **NANA 🥹**: *“A name that feels soft, close, and full of affection.”*
     - **BANGARAM 🤍**: *“A precious person who holds a special place in my heart.”*
4. **Surprise 4 — A Little Gift for You 🎁**
   - Centered large animated gift box with bows and ribbons.
   - Tapping lifts the lid, releases flower petals/confetti, floats a glowing heart, and displays your heartfelt wish.
   - Includes an interactive button: *“Open One More Little Note 💌”* revealing: *“Your presence in my life is a gift I will never take for granted, Nana. 🥹”*
5. **Surprise 5 — Why You Are So Special to Me 🌸**
   - Six interactive pastel cards that expand on click with smooth micro-animations:
     1. Ordinary moments feel special
     2. Part of my seven-year story
     3. Your own special place in my heart
     4. Someone I treasure
     5. Part of so many cherished memories
     6. Hoping our story continues for many years
6. **Surprise 6 — Our Friendship Movie 🎬✨**
   - The eight generated video scenes (Scene 1 through Scene 7 and the Final Scene) merged into a continuous 1080p Full HD silent video (`lalasa_friendship_movie.mp4`) with all audio stripped.
   - Cinema-style romantic video theatre with fairy lights, custom playback controls, dynamic emotional subtitles, fullscreen support, and a direct **Save MP4** download button.
7. **Surprise 7 — My Forever Person 🤍**
   - Warm cream parchment letter with the complete, heartfelt birthday message.
   - Animated 25th birthday cake with **25 flickering candles**.
   - Seven glowing stars orbiting a heart.
   - Final keepsake banner: *“Made with love, just for you, Lalasa. 💗”*
   - Two working navigation buttons:
     - *“Replay Our Friendship Movie 🎬”* (navigates back to Surprise 6)
     - *“Start All Seven Surprises Again 🎀”* (resets progress and returns to Surprise 1)

---

## 🚀 Running Locally & On Your Network

### Development Server (Vite)
In your terminal at `C:\Users\mps\.gemini\antigravity-ide\scratch\lalasa-birthday`:
```powershell
npm run dev
```

Because `port: 5180` and `host: true` are enabled in `vite.config.js`:
- **Local:** `http://localhost:5180/`
- **Network:** `http://<your-ip>:5180/` *(Open this on your smartphone on the same Wi-Fi!)*

### Without Terminal
Double-click `index.html` to open directly in any web browser.

---

## 🔒 Privacy & Photo Handling

- **Zero Server Uploads**: Selected photos remain strictly in local browser memory via `URL.createObjectURL` and are revoked on change or exit.
- **Public Hosting Warning**: If you ever push this site to a public GitHub repository or hosting platform like Vercel, any hardcoded photos or private text placed in the repository become visible to anyone who visits or inspects the files.
- **Recommended Sharing**: Zip the `lalasa-birthday` folder and send it directly to Lalasa via WhatsApp, AirDrop, Signal, or private Drive. She can unzip and double-click `index.html` to enjoy her gift completely offline with 100% privacy.
