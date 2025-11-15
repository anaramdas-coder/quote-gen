# Mountain Quote Generator

A minimal Next.js app that serves a fresh motivational quote with a random Canadian scenery backdrop from Unsplash every time you request a new one. The interface is styled with Tailwind CSS.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. (Optional) Set up Unsplash API for random Canadian scenery images:
   - Visit [Unsplash Developers](https://unsplash.com/developers) and create a free account
   - Create a new application to get your Access Key
   - Copy `.env.local.example` to `.env.local` and add your API key:
     ```bash
     cp .env.local.example .env.local
     ```
   - Edit `.env.local` and replace `your_unsplash_access_key_here` with your actual API key
   
   **Note:** If you don't set up an API key, the app will use curated fallback Canadian scenery images.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser to view the app.

## Features

- Fetches inspirational quotes from the public Quotable API with graceful fallbacks.
- Generates a new random Canadian scenery background from Unsplash for each quote refresh.
- Uses Unsplash API when configured, falls back to curated images otherwise.
- Minimal, glassmorphic interface built with Tailwind CSS.

## Project Structure

- `src/app/page.tsx` – Client component that renders the UI and handles refreshes.
- `src/app/api/quote/route.ts` – Server route that retrieves quotes and background images.
- `tailwind.config.ts` & `src/app/globals.css` – Tailwind setup and global styling.

Feel free to adapt the APIs, add caching, or integrate your own AI-generated quotes.
