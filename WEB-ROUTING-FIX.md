# Web routing fallback

This build contains a browser-safe navigation fallback for Windows/Expo Router environments where the URL changes but the root launcher remains mounted.

- `app/index.tsx` reads the browser pathname and renders the matching screen from the manifest.
- Browser navigation uses full URL navigation so every click reloads the requested route reliably.
- Native Android/iOS navigation continues to use Expo Router.
