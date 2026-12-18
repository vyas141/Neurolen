NEUROLEN — live on Vercel
Project layout for Vercel: src/ holds the app files in parts, build.js joins them into public/, api/ask.js is the AI function.
AI: works automatically on Vercel through the AI Gateway (OIDC). Optional env vars: AI_GATEWAY_API_KEY, AI_MODEL.
Plain hosting: all app files in this zip can also be served as a static site; the AI needs the api/ask function.
Data: IndexedDB on each device. Accounts are device-local (hashed passwords + recovery code). Use Settings → Backup.
See FEATURES.md for the full feature list (100 features).
