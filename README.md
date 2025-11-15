# Streaming Dashboard

A modern streaming discovery dashboard built using **Next.js 16**, **TypeScript**, and **TailwindCSS**. The project fetches movies and series data from the **OMDB API**, displays categorized rows, supports light/dark theme toggling, and allows users to maintain a **Watch Later** list using local storage.

---

## 🚀 Features

### **🎬 Movie & Series Discovery**

* Displays movies and TV series based on predefined search categories.
* Fetches metadata (title, poster, rating, etc.) from the OMDB API.
* Optimized, deduplicated results.

### **🌗 Light & Dark Mode**

* Fully responsive theme toggle button.
* User preference is stored in `localStorage`.
* Text, background, and UI elements adapt correctly to theme.

### **📝 Watch Later List**

* Add movies to a "Watch Later" list.
* List is stored in `localStorage`.
* Remove movies or clear the entire list.
* Works across browser tabs with storage sync.

### **📱 Fully Responsive UI**

* Mobile-friendly movie rows with horizontal scrolling.
* Desktop layout with multiple categories.
* Styled using TailwindCSS utility classes.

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

## 🔑 Environment Variables

Create a `.env.local` file:

```
OMDB_API_KEY=your_api_key_here
NEXT_PUBLIC_OMDB_API_KEY=your_api_key_here
```

Get your API key from: [https://www.omdbapi.com/](https://www.omdbapi.com/)

---

## 🛠️ Installation

```bash
npm install
npm run dev
```

Open the app at **[http://localhost:3000](http://localhost:3000)**

---

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

---

## 📌 Future Enhancements

* Search bar for movies & series
* Pagination support
* User authentication
* Favorites list with cloud storage
* Animations & micro-interactions

---

## 👨‍💻 Developer

**Sai Chandan**

* Full-stack developer
* Passionate about frontend design & modern JS frameworks

---

If you want to extend this README (badges, screenshots, deployment guide), just tell me!
