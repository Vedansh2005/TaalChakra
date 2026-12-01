# Taal Chakra Sangeet Saunstha (ताल चक्र)

Official website for **Taal Chakra Sangeet Saunstha**, an Indian classical music group based in Guddem, Siolim, Goa (Reg. No. 149/Goa/2025).

Designed and built as a bespoke cultural institution website with React, TypeScript, Tailwind CSS, Framer Motion, and typography with Cormorant Garamond, Source Sans 3, and Noto Serif Devanagari.

---

## 🪘 Quick Start (Run Locally)

You only need **Node.js** (v18 or higher) installed on your computer.

```bash
# 1. Open the project folder in your terminal
cd taalchakra-website

# 2. Install dependencies (only needed once)
npm install

# 3. Start local development server
npm run dev
```

Open `http://localhost:5173` in your browser. Any change you save in your editor will update on your screen instantly.

To test the production build locally:
```bash
npm run build
npm run preview
```

---

## ✍️ How to Edit Text (For Non-Developers)

All text on the website is kept in simple, clearly labeled files inside the **`src/content/`** directory. You don't need to touch any code or styling files.

| File | What it controls |
| :--- | :--- |
| **`src/content/site.ts`** | Organization name, tagline, about paragraphs, objectives, timeline, committee members, contact info (phone, email, address), and homepage stats. |
| **`src/content/guruji.ts`** | Guruji's name, title, biography paragraphs, years of experience, number of students mentored, and Guruji's quote. |
| **`src/content/programs.ts`** | Details of musical workshops, monthly baithaks, annual Guru Vandana, and stage performances. |
| **`src/content/students.ts`** | List of students, their bios, achievements, and competition prizes. |
| **`src/content/artists.ts`** | The 21 performing artists for the Sangeet Sammelan 2027 and their short bios. |
| **`src/content/sammelan.ts`** | Sammelan event date, time, venue, Google Maps link, objectives, sponsorship tiers, and the flag to show/hide sponsorship amounts (`showSponsorshipAmounts: true/false`). |
| **`src/content/gallery.ts`** | Gallery category filters (Workshops, Baithaks, Guru Vandana, Performances, Events). |
| **`src/content/social.ts`** | Links to Instagram, YouTube, Facebook, and WhatsApp. |

### How to edit:
1. Open any of the files above in a text editor (e.g., VS Code or Notepad).
2. Look for the English sentences inside quotes `'...'`.
3. Edit the words, save the file, and the website updates automatically!

---

## 📸 How to Add or Change Photos

All images live in folders inside **`public/images/`**:

```text
public/images/
├── logo/            <- Logo file (logo.png)
├── hero/            <- Hero background photos
├── guruji/          <- Guruji's portrait (guruji-portrait.jpg)
├── workshops/       <- Workshop photos
├── baithaks/        <- Monthly baithak photos
├── guru-vandana/    <- Annual Guru Vandana celebration photos
├── students/        <- Individual student portraits
├── artists/         <- 21 Sammelan artists photos
├── performances/    <- Stage performance photos
└── gallery/         <- Automatic photo gallery
```

### Adding Photos to the Gallery (Automatic!)
The photo gallery uses automatic detection. To add a new photo to the gallery:
1. Drop your `.jpg`, `.jpeg`, `.png`, or `.webp` photo directly into `public/images/gallery/`.
2. Name the file with its category prefix:
   - `workshop-02.jpg` (categorized under **Workshops**)
   - `baithak-02.jpg` (categorized under **Baithaks**)
   - `guru-vandana-03.jpg` (categorized under **Guru Vandana**)
   - `performance-02.jpg` (categorized under **Performances**)
   - `event-02.jpg` (categorized under **Events**)
3. That's it! It automatically appears in the masonry grid and lightbox.

> **Tasteful Placeholders**: If an image file is not found, the website displays a graceful, tinted frame with a warm instrument icon rather than a broken image box.

---

## ✉️ Contact Form Configuration

The contact form is configured to work with either **Formspree** or **Web3Forms**, with a built-in fallback to direct email (`mailto:`).

To receive messages directly to your inbox:
1. Create a free form at [Formspree.io](https://formspree.io) or [Web3Forms.com](https://web3forms.com).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Set your endpoint URL:
   ```env
   VITE_FORM_ENDPOINT=https://formspree.io/f/your_form_id
   ```
If left blank, the form automatically uses the visitor's email client to email `taalchakra149@gmail.com`.

---

## 🚀 How to Deploy (Free on Vercel or Netlify)

### Option A: Deploy with Vercel (Recommended)
1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) with GitHub.
3. Click **Add New Project** and select your `taalchakra-website` repo.
4. Framework Preset will auto-detect as **Vite**.
5. Click **Deploy**. Your website is live with free SSL!

### Option B: Deploy with Netlify
1. Sign in to [Netlify](https://netlify.com).
2. Drag and drop the `dist/` folder created by `npm run build`, OR connect your GitHub repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy Site**.

---

## 🏛️ Project Structure

```text
taalchakra-website/
├── public/                 # Static assets (images, fonts, docs, robots, sitemap)
│   ├── docs/proposal.pdf   # Sponsorship Proposal PDF download
│   ├── images/             # All website photography & logo
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── intro/          # 16-beat Teental dot ring & curtain intro animation
│   │   ├── layout/         # Header with Devanagari logo, responsive nav, Footer
│   │   ├── ui/             # SafeImage, Reveal animations, SectionHeading, Button
│   ├── content/            # All editable website text and data files
│   ├── hooks/              # Custom hooks (scroll, counter, lightbox, gallery loader)
│   ├── pages/              # Home, About, Guruji, Programs, Students, Gallery, Sammelan, Contact, NotFound
│   ├── styles/             # Tailwind & typography CSS
│   ├── utils/              # SEO JSON-LD structured data & calendar links
│   ├── App.tsx             # Route definitions & lazy loading
│   └── main.tsx            # Entry point
├── tailwind.config.js      # Palette (#17365D navy, #EBBB92 peach, #B08D45 gold, #FBF6EF cream)
├── vite.config.ts
└── package.json
```

---

## 📜 Credits & Registration
- **Organization**: Taal Chakra Sangeet Saunstha, Guddem, Siolim, Goa
- **Registration**: Dept. of Art & Culture, Government of Goa — Reg. No. 149/Goa/2025
- **Guru**: Shri Tukaram Bitye Govekar
