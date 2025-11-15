# Streaming Dashboard

A modern streaming discovery platform built using **Next.js 16**, **TypeScript**, and **TailwindCSS**.
The application fetches movies and series data from the **OMDB API**, displays categorized rows, supports theme toggling, and allows users to maintain a **Watch Later** list using local storage.

---

## 🌍 Live Demo

🔗 **[https://chandan-streaming-dashboard.vercel.app/](https://chandan-streaming-dashboard.vercel.app/)**

## 📦 GitHub Repository

🔗 **[https://github.com/Saichandanyadav/chandan-streaming-dashboard](https://github.com/Saichandanyadav/chandan-streaming-dashboard)**

---

## 🚀 Features

### 🎬 Movie & Series Discovery

* Predefined movie & series categories
* Fetches metadata from OMDB API
* Automatic deduplication & optimized rendering

### 🌗 Light & Dark Mode

* Smooth light/dark theme switching
* Theme preference stored in `localStorage`
* All UI elements adapt instantly

### 📝 Watch Later List

* Add and remove movies from a personal list
* Fully stored in `localStorage`
* Syncs across tabs using browser storage events

### 📱 Fully Responsive

* Clean mobile-first layout
* Horizontal scrollable rows (mobile)
* Multi-row desktop layout with category grouping
* Styled with TailwindCSS

---

## 📁 Project Structure

```
streaming-dashboard/
│
├── app/
│   ├── movie/[id]/page.tsx
│   ├── movies/page.tsx
│   ├── series/page.tsx
│   ├── watch-later/page.tsx
│   ├── globals.css
│   └── layout.tsx
│
├── components/
│   ├── Header.tsx
│   ├── HeroBanner.tsx
│   └── MovieRow.tsx
│
├── types/
│   └── movie.ts
│
├── public/
│   └── placeholder.avif
│
├── .env.local
├── next.config.js
└── README.md
```

---

## 🔑 Environment Setup

Create a **.env.local** file:

```
OMDB_API_KEY=your_api_key_here
NEXT_PUBLIC_OMDB_API_KEY=your_api_key_here
```

Get an API key from:
👉 [https://www.omdbapi.com/](https://www.omdbapi.com/)

---

## 🛠️ Installation

```bash
npm install
npm run dev
```

Visit: **[http://localhost:3000](http://localhost:3000)**

---

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

---

## 📌 Future Enhancements

* Advanced movie search functionality
* Pagination for large results
* User login system
* Cloud-based favorites syncing
* Smooth animations & micro-interactions
* Genre filters & sorting

---

## 👨‍💻 Developer

**Sai Chandan**
Full-stack Developer • Frontend Enthusiast • JavaScript Lover


