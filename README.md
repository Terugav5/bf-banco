# DiscordDB 🗄️

A complete serverless database API for Discord bots — built with Next.js, deployed on Vercel or Netlify. No external database required.

## Features

- 🔐 User authentication (JWT)
- 🗂️ JSON-based collections (stored as files)
- 🔑 API key system per user
- 📊 Dashboard to view/manage data
- 📖 Built-in documentation page
- ⚡ Works on Vercel & Netlify (serverless)

## Project Structure

```
/app
  /page.jsx          → Landing page
  /login/page.jsx    → Login
  /register/page.jsx → Register
  /dashboard/page.jsx→ Dashboard (protected)
  /docs/page.jsx     → API documentation

  /api
    /auth/login      → POST  - Login
    /auth/register   → POST  - Register
    /api/set         → POST  - Save data (bot endpoint)
    /api/get         → GET   - Read data (bot endpoint)
    /api/update      → PUT   - Update data (bot endpoint)
    /api/delete      → DELETE - Delete data (bot endpoint)
    /collections/... → Dashboard collection management
    /keys/...        → API key management

/lib
  storage.js         → JSON file read/write system
  auth.js            → JWT + bcrypt helpers
  apikey.js          → API key generation & validation

/data                → Auto-created, stores all JSON files
```

## Quick Start (Local)

```bash
npm install
cp .env.example .env.local
# Edit .env.local and set JWT_SECRET
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

1. Push this project to GitHub
2. Import in https://vercel.com/new
3. Add environment variable: `JWT_SECRET=your_secret_here`
4. Deploy

> ⚠️ **Important**: Vercel's serverless functions have an ephemeral filesystem — data written during one request may not persist across requests. For production persistence, mount a persistent volume or switch the storage layer to a KV store (Vercel KV, Upstash Redis, etc). The JSON file system works great for development and testing.

## Deploy to Netlify

1. Push to GitHub
2. Import in https://app.netlify.com
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Add env var: `JWT_SECRET=your_secret_here`

## Bot Usage Example

```js
const axios = require("axios");

const BASE = "https://your-site.vercel.app";
const KEY  = "sk_your_api_key"; // from dashboard

// Save data
await axios.post(`${BASE}/api/set`, {
  apiKey: KEY,
  collection: "economy",
  key: "user_123",
  data: { coins: 500 }
});

// Read data
const res = await axios.get(`${BASE}/api/get`, {
  params: { apiKey: KEY, collection: "economy", key: "user_123" }
});
console.log(res.data.data); // { coins: 500 }

// Update (merge)
await axios.put(`${BASE}/api/update`, {
  apiKey: KEY, collection: "economy", key: "user_123",
  data: { coins: 750 }
});

// Delete
await axios.delete(`${BASE}/api/delete`, {
  data: { apiKey: KEY, collection: "economy", key: "user_123" }
});
```

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/set` | Create or overwrite record |
| GET | `/api/get` | Read record(s) |
| PUT | `/api/update` | Merge/patch record |
| DELETE | `/api/delete` | Delete record |

All bot endpoints require `apiKey` in the request body/params.
