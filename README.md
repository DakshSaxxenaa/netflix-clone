# 🎬 Netflix Clone

A Netflix-inspired streaming platform UI built with React, featuring user authentication, movie browsing, and a responsive design.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.18-06B6D4?style=flat&logo=tailwindcss)
![Firebase](https://img.shields.io/badge/Firebase-12.7.0-FFCA28?style=flat&logo=firebase)

## ✨ Features

- 🔐 **User Authentication** - Sign up & Sign in with Firebase Auth
- 🎥 **Movie Trailers** - Watch trailers directly in the background
- 📽️ **Movie Categories** - Browse Now Playing, Popular, Top Rated & Upcoming movies
- 🎞️ **Movie Cards** - Beautiful horizontal scrolling movie lists
- 📱 **Responsive Design** - Works on all screen sizes
- 🌐 **Multi-language Support** - Language configuration support
- 🎨 **Modern UI** - Netflix-like dark theme with Tailwind CSS

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | Frontend Framework |
| Vite | Build Tool & Dev Server |
| Redux Toolkit | State Management |
| React Router DOM | Client-side Routing |
| Tailwind CSS | Styling |
| Firebase | Authentication |
| TMDB API | Movie Data |

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/DakshSaxxenaa/netflix-clone.git
   cd netflix-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_TMDB_API_KEY=your_tmdb_api_key_here
   VITE_FIREBASE_API_KEY=your_firebase_api_key_here
   ```

4. **Get your API keys**
   - **TMDB API**: Sign up at [themoviedb.org](https://www.themoviedb.org/) and get your API Read Access Token
   - **Firebase**: Create a project at [Firebase Console](https://console.firebase.google.com/) and get your API key

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to `http://localhost:5173`

## 🚀 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 📁 Project Structure

```
netflix-clone/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Body.jsx
│   │   ├── Browse.jsx
│   │   ├── Header.jsx
│   │   ├── Login.jsx
│   │   ├── MainContainer.jsx
│   │   ├── SecondaryContainer.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieList.jsx
│   │   ├── VideoContainer.jsx
│   │   └── VideoTitle.jsx
│   ├── customHooks/
│   │   ├── useMovieTrailer.js
│   │   ├── useNowPlayingMovies.js
│   │   ├── usePopularMovies.js
│   │   ├── useTopRatedMovies.js
│   │   └── useUpcomingMovies.js
│   ├── utils/
│   │   ├── appStore.js
│   │   ├── constants.js
│   │   ├── firebase.js
│   │   ├── movieSlice.js
│   │   ├── userSlice.js
│   │   └── validate.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_TMDB_API_KEY` | TMDB API Read Access Token |
| `VITE_FIREBASE_API_KEY` | Firebase Web API Key |


## 📝 License

This project is for educational purposes only. Netflix is a registered trademark of Netflix, Inc.

---

⭐ If you found this project helpful, please give it a star!
