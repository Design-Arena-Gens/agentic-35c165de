# Agentic Greeting

A lightweight Next.js web app that offers an interactive greeting and is ready for deployment on Vercel.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Visit `http://localhost:3000` to view the app.

## Scripts

- `npm run dev` – Start the development server.
- `npm run build` – Create a production build.
- `npm run start` – Serve the production build.
- `npm run lint` – Run ESLint with the Next.js config.

## Deploy

Deploy with Vercel:
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-35c165de
```

After deployment, confirm it loads:
```bash
curl https://agentic-35c165de.vercel.app
```
