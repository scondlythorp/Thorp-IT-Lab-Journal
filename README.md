# Thorp IT Lab Journal

> A lightweight Vue + Firebase note-taking journal for quick IT lab notes, troubleshooting logs, and technical references.

Customized and maintained by **scondlythorp** based on [google-keep-vue-firebase](https://github.com/bchiang7/google-keep-vue-firebase) by Brittany Chiang (inspired by the [Scotch.io Vue + Firebase tutorial](https://scotch.io/tutorials/building-a-google-keep-clone-with-vue-and-firebase-pt-1)).

## Attribution & Modifications

- **Original project:** [`bchiang7/google-keep-vue-firebase`](https://github.com/bchiang7/google-keep-vue-firebase) (author: Brittany Chiang)
- **Customizations in this repository:**
  - Rebranded page title and header to **Thorp IT Lab Journal**.
  - Replaced deprecated `node-sass` with Dart Sass (`sass`) for compatibility with modern Node.js versions.
  - Added graceful guards when Firebase credentials are not configured, plus an inline setup notice in the UI.
  - Guarded null snapshot values in `Notes.vue`.

## Tech Stack

- Vue 2 (`@vue/cli-service` v3)
- Firebase Realtime Database (`firebase` v7)
- Dart Sass (`sass`)

## Local Setup

1. Copy `.env.example` to `.env` and fill in your Firebase project settings (Realtime Database required for saving/syncing notes):

   ```bash
   cp .env.example .env
   ```

2. Install dependencies:

   ```bash
   npm install --legacy-peer-deps
   ```

3. Run the development server (on Node.js 17+, webpack 4 requires `--openssl-legacy-provider`):

   ```bash
   NODE_OPTIONS=--openssl-legacy-provider npm run serve
   ```

   On Windows PowerShell:

   ```powershell
   $env:NODE_OPTIONS="--openssl-legacy-provider"; npm run serve
   ```

4. Build for production:

   ```powershell
   $env:NODE_OPTIONS="--openssl-legacy-provider"; npm run build
   ```

## Notes

- Without `.env` Firebase credentials, the UI still loads cleanly at `http://localhost:8080` and displays a configuration notice.
- Never commit `.env` or Firebase credentials.
