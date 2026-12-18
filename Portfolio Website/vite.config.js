import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const HEX = /^#[0-9a-f]{3,8}$/i;

// Reads the current theme (Firestore themes/current) and writes its colors into
// index.html as window.__SITE_THEME__, so the boot screen can use the real theme
// color from the very first frame, even when the browser has nothing cached.
// Dev server: runs on every page request (always current). Build: runs once.
function injectCurrentTheme(env) {
  return {
    name: 'inject-current-theme',
    async transformIndexHtml(html, ctx) {
      const projectId = env.VITE_FIREBASE_PROJECT_ID;
      const apiKey = env.VITE_FIREBASE_API_KEY;
      if (!projectId || !apiKey) return html;

      try {
        const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/themes/current?key=${apiKey}`;
        const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
        if (!res.ok) return html;
        const fields = (await res.json()).fields?.palette?.mapValue?.fields || {};
        const color = (key) => {
          const value = fields[key]?.stringValue;
          return HEX.test(value || '') ? value : undefined;
        };
        const primary = color('primary');
        if (!primary) return html;

        // live: fetched for this request (dev server), so it beats any browser-saved copy
        const palette = { primary, secondary: color('secondary') || primary, accent: color('accent') || primary, live: Boolean(ctx?.server) };
        return html.replace('<!-- site-theme -->', `<script>window.__SITE_THEME__ = ${JSON.stringify(palette)};</script>`);
      } catch {
        return html; // offline or slow: fall back to the browser-saved theme
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), injectCurrentTheme(loadEnv(mode, process.cwd(), 'VITE_'))],
}))
