# Nazwa Firdaus — Portfolio

Portfolio website dengan tema **Dark Editorial Brutalism** menggunakan Vite + React.

## Tech Stack

- **Framework**: Vite + React (JSX)
- **Styling**: Tailwind CSS v3
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Syne, DM Sans, JetBrains Mono (Google Fonts)

## Setup & Installation

### Option A: Dari Scratch (Recommended)

```bash
# 1. Buat project Vite baru
npm create vite@latest my-portfolio -- --template react
cd my-portfolio

# 2. Hapus file default Vite
rm -rf src/

# 3. Copy semua file dari folder ini ke dalam project
#    (copy folder src/, dan semua file config di root)

# 4. Install dependencies
npm install framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 5. Jalankan dev server
npm run dev
```

### Option B: Copy Langsung

```bash
# Extract zip ini, masuk ke folder
cd my-portfolio

# Install semua dependencies
npm install

# Jalankan
npm run dev
```

Buka browser di `http://localhost:5173`

## Struktur File

```
src/
├── components/
│   ├── Navbar.jsx       ← Sticky nav + mobile overlay menu
│   ├── Hero.jsx         ← Full-screen hero + typewriter effect
│   ├── About.jsx        ← Personal statement + fact grid
│   ├── Projects.jsx     ← Project cards dengan hover animation
│   ├── TechStack.jsx    ← Terminal-style tech display
│   ├── Contact.jsx      ← Contact rows dengan hover effect
│   └── Footer.jsx       ← Footer + back-to-top
├── data/
│   └── portfolio.js     ← ✏️  EDIT FILE INI untuk ganti konten
├── hooks/
│   └── useScrollReveal.js
├── App.jsx
├── main.jsx
└── index.css
```

## Customize Konten

Edit file `src/data/portfolio.js` untuk mengganti:
- Nama, role, tagline
- Data about / universitas / status
- Daftar project
- Tech stack
- Info kontak (email, LinkedIn, GitHub)

## Build untuk Production

```bash
npm run build
# Output di folder dist/
```

Deploy ke Vercel, Netlify, atau hosting lainnya.
