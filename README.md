# Developing and Testing PWA with Vite

This project uses [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) to enable Progressive Web App features.

## PWA Development Notes

- **PWA install prompt and service worker** work in development mode, but **offline support does not work with the Vite dev server**. This is because Vite serves files dynamically in dev, and the service worker cannot cache them.
- To test offline support, you must use a production build:

```bash
npm run build
npm run preview
```

- Open the preview URL in your browser, let the app load, then set your browser to "Offline" and reload. The app should load from cache and work offline.
- If you see errors like `Precaching did not find a match for ...` or `No route found for: ...` in dev mode, this is expected and not a problem for production.
- **Use unique ports** (this project uses Vite defaults+1: `5174` for dev, `4174` for preview) to prevent service worker registration conflicts with other localhost projects on the same port. Alternatively, you could use unique `scope` and `base` URLs.

## PWA Configuration

- The PWA manifest and service worker are configured in `vite.config.ts` using the `VitePWA` plugin.
- Static assets (icons, etc.) are in the `public/` directory and referenced in the manifest.

For more details, see the [VitePWA documentation](https://vite-pwa-org.netlify.app/).

## PWA Install Button Requirements

- For the PWA install button ("Add to Home Screen") to appear, your app must:
  - Be served over HTTPS (except on localhost for development)
  - Include a valid `manifest.webmanifest` with at least:
    - `name` or `short_name`
    - `icons` (at least one 192x192 or 512x512 PNG)
    - `start_url`
    - `display` set to `standalone` or `fullscreen`
  - Have a registered service worker
- Most of these requirements are handled automatically by VitePWA based on your configuration in `vite.config.ts`.
- **You must supply the required icon files yourself** (see the `public/` directory for provided examples).

## Favicon and Icon Generation

- Favicons and PWA icons in this project were generated using [favicon.inbrowser.app/tools/favicon-generator](https://favicon.inbrowser.app/tools/favicon-generator).
- Alternatively, you can generate all required icons automatically at build time using [vite-pwa/assets-generator](https://github.com/vite-pwa/assets-generator).

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    // Add the react-x and react-dom plugins
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    // other rules...
    // Enable its recommended typescript rules
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```
