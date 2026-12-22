# Image-recognition-Web-App

A React app that detects faces in an image URL with the Clarifai face-detection model.

1. Clone this repo.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set `VITE_CLARIFAI_PAT` to your own Clarifai personal access token. You can create one at [clarifai.com](https://www.clarifai.com/). Never commit `.env.local`.
4. Run `npm run dev` (or `npm start`) and open http://localhost:5173.

`npm run build` writes a production build to `dist/`. Sign in, register and the entry counter call a backend on `http://localhost:3000`.

Vite puts `VITE_*` variables into the browser bundle, so anyone who loads the app can read the token. Use a token restricted to this app.
