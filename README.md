# Bishop Movie

A free movie and TV show streaming platform built with HTML, CSS, and JavaScript. Features a modern UI with both desktop and mobile views.

## Features

- **Movie & TV Streaming** - Powered by Vidking Player
- **Responsive Design** - Desktop and mobile optimized interfaces
- **Search** - Find movies and TV shows
- **Progress Tracking** - Player events for watch progress
- **Ad Blocker Recommendation** - uBlock Origin integration

## Quick Deploy (Vercel)

### Step 1: Push to GitHub
Run the batch file:
```
push-to-github.bat
```

Or manually:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/markjones22347-ops/bishopmovie.git
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your `bishop-movie` repository
3. Click **Deploy**

Done! Your site will be live in seconds.

## Tech Stack

- Frontend: Vanilla HTML/CSS/JS
- Backend: Node.js (Vercel Serverless Functions)
- API: TMDB (The Movie Database)
- Player: Vidking.net embed

## Credits

- Data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/)
- Video player by [Vidking](https://www.vidking.net/)
- Made by Bishop

## License

This project is for educational purposes only.
