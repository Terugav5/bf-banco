'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Database, Copy, Check, ArrowLeft, Terminal } from 'lucide-react';

function CodeBlock({ code, lang = 'js' }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative group">
      <pre className="bg-[#0d0d15] border border-dark-border rounded-xl p-5 text-sm font-mono text-gray-300 overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
      <button onClick={copy}
        className="absolute top-3 right-3 p-1.5 rounded-lg bg-dark-border hover:bg-blue-500/20 text-gray-500 hover:text-blue-400 transition-all opacity-0 group-hover:opacity-100">
        {copied ? <Check size={13} /> : <Copy size={13} />}
      </button>
    </div>
  );
}

function Section({ title, method, endpoint, desc, children }) {
  const colors = { GET: 'text-green-400 bg-green-500/10 border-green-500/30', POST: 'text-blue-400 bg-blue-500/10 border-blue-500/30', PUT: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30', DELETE: 'text-red-400 bg-red-500/10 border-red-500/30' };
  return (
    <div className="border border-dark-border rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-dark-border flex items-center gap-3">
        {method && <span className={`badge border font-mono text-xs px-2 py-0.5 rounded ${colors[method]}`}>{method}</span>}
        {endpoint && <code className="text-sm text-gray-300 font-mono">{endpoint}</code>}
        <h3 className="text-sm font-semibold text-white ml-auto">{title}</h3>
      </div>
      <div className="p-5 space-y-4">
        {desc && <p className="text-sm text-gray-400">{desc}</p>}
        {children}
      </div>
    </div>
  );
}

export default function DocsPage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-dark-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2">
              <Database size={18} className="text-blue-500" />
              <span className="font-bold text-white font-mono">DiscordDB</span>
              <span className="text-gray-600">/</span>
              <span className="text-gray-400 text-sm">Docs</span>
            </div>
          </div>
          <Link href="/register" className="btn-primary text-sm py-1.5 px-4">Get Started</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-1">
              {['Getting Started', 'Authentication', 'Set Data', 'Get Data', 'Update Data', 'Delete Data', 'Error Codes', 'Examples'].map(item => (
                <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                  className="block px-3 py-2 text-sm text-gray-500 hover:text-white hover:bg-dark-hover rounded-lg transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3 space-y-10 animate-fade-in">
            <div>
              <div className="badge bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
                <Terminal size={11} /> REST API v1
              </div>
              <h1 className="text-3xl font-bold text-white mb-3">API Documentation</h1>
              <p className="text-gray-400 leading-relaxed">
                DiscordDB provides a simple REST API to store, retrieve, update and delete data for your Discord bots.
                All requests require a valid API key generated from your dashboard.
              </p>
            </div>

            <div id="getting-started" className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-dark-border pb-3">Getting Started</h2>
              <p className="text-sm text-gray-400">Base URL for all API requests:</p>
              <CodeBlock code="https://your-deployment.vercel.app" />
              <p className="text-sm text-gray-400">Install axios in your bot project:</p>
              <CodeBlock code="npm install axios" />
            </div>

            <div id="authentication" className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-dark-border pb-3">Authentication</h2>
              <p className="text-sm text-gray-400">
                Every request to the bot API requires an <code className="text-blue-400 bg-blue-500/10 px-1 rounded">apiKey</code> field.
                Generate your key from the <Link href="/dashboard" className="text-blue-400 hover:underline">Dashboard → API Keys</Link>.
              </p>
              <div className="card bg-yellow-500/5 border-yellow-500/20">
                <p className="text-xs text-yellow-400">⚠️ Keep your API key secret. Never expose it in public repositories.</p>
              </div>
            </div>

            <div id="set-data" className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-dark-border pb-3">Set Data</h2>
              <Section method="POST" endpoint="/api/set" title="Create or overwrite a record"
                desc="Saves data to a collection. If the key exists, it will be overwritten.">
                <CodeBlock code={`const axios = require("axios");

await axios.post("https://your-site.vercel.app/api/set", {
  apiKey: "sk_your_api_key",
  collection: "economy",      // collection name (creates if not exists)
  key: "user_123456789",      // unique identifier (e.g. Discord user ID)
  data: {
    coins: 500,
    level: 10,
    xp: 2400,
    lastDaily: "2024-01-15"
  }
});`} />
                <div className="text-xs text-gray-500 space-y-1">
                  <p><code className="text-blue-400">collection</code> — Name of the data collection (alphanumeric, _ and -)</p>
                  <p><code className="text-blue-400">key</code> — Unique record identifier (e.g. Discord user ID)</p>
                  <p><code className="text-blue-400">data</code> — Any JSON object to store</p>
                </div>
                <p className="text-xs text-gray-500 font-semibold mt-2">Response:</p>
                <CodeBlock code={`{ "success": true, "collection": "economy", "key": "user_123", "data": { "coins": 500, "level": 10 } }`} />
              </Section>
            </div>

            <div id="get-data" className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-dark-border pb-3">Get Data</h2>
              <Section method="GET" endpoint="/api/get" title="Retrieve a record"
                desc="Fetches data for a specific key, or all records in a collection.">
                <CodeBlock code={`// Get single record
const res = await axios.get("https://your-site.vercel.app/api/get", {
  params: {
    apiKey: "sk_your_api_key",
    collection: "economy",
    key: "user_123456789"
  }
});
console.log(res.data.data); // { coins: 500, level: 10 }

// Get all records in a collection (omit key)
const all = await axios.get("https://your-site.vercel.app/api/get", {
  params: { apiKey: "sk_your_api_key", collection: "economy" }
});
console.log(all.data.data); // { user_123: {...}, user_456: {...} }`} />
              </Section>
            </div>

            <div id="update-data" className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-dark-border pb-3">Update Data</h2>
              <Section method="PUT" endpoint="/api/update" title="Merge/update a record"
                desc="Merges new data into an existing record. Only provided fields are updated — others remain unchanged.">
                <CodeBlock code={`// Existing data: { coins: 500, level: 10, xp: 200 }
await axios.put("https://your-site.vercel.app/api/update", {
  apiKey: "sk_your_api_key",
  collection: "economy",
  key: "user_123456789",
  data: { coins: 750 }  // only coins is updated
});
// Result: { coins: 750, level: 10, xp: 200 }`} />
              </Section>
            </div>

            <div id="delete-data" className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-dark-border pb-3">Delete Data</h2>
              <Section method="DELETE" endpoint="/api/delete" title="Remove a record"
                desc="Permanently deletes a specific record from a collection.">
                <CodeBlock code={`await axios.delete("https://your-site.vercel.app/api/delete", {
  data: {
    apiKey: "sk_your_api_key",
    collection: "economy",
    key: "user_123456789"
  }
});`} />
              </Section>
            </div>

            <div id="error-codes" className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-dark-border pb-3">Error Codes</h2>
              <div className="card space-y-3">
                {[
                  { code: '200', label: 'OK', desc: 'Request successful' },
                  { code: '400', label: 'Bad Request', desc: 'Missing or invalid parameters' },
                  { code: '401', label: 'Unauthorized', desc: 'Invalid or missing API key' },
                  { code: '403', label: 'Forbidden', desc: 'Tried to access reserved collection' },
                  { code: '404', label: 'Not Found', desc: 'Record does not exist' },
                  { code: '500', label: 'Server Error', desc: 'Something went wrong on the server' },
                ].map(e => (
                  <div key={e.code} className="flex items-center gap-4 py-2 border-b border-dark-border last:border-0">
                    <code className={`font-mono text-sm w-12 ${e.code.startsWith('2') ? 'text-green-400' : e.code.startsWith('4') ? 'text-yellow-400' : 'text-red-400'}`}>{e.code}</code>
                    <span className="text-sm text-gray-300 w-28">{e.label}</span>
                    <span className="text-sm text-gray-500">{e.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div id="examples" className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-dark-border pb-3">Full Bot Example</h2>
              <CodeBlock code={`const { Client, GatewayIntentBits } = require("discord.js");
const axios = require("axios");

const DB_URL = "https://your-site.vercel.app";
const API_KEY = "sk_your_api_key";

const db = {
  async get(collection, key) {
    const res = await axios.get(\`\${DB_URL}/api/get\`, {
      params: { apiKey: API_KEY, collection, key }
    });
    return res.data.data;
  },
  async set(collection, key, data) {
    await axios.post(\`\${DB_URL}/api/set\`, { apiKey: API_KEY, collection, key, data });
  },
  async update(collection, key, data) {
    await axios.put(\`\${DB_URL}/api/update\`, { apiKey: API_KEY, collection, key, data });
  }
};

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages] });

client.on("messageCreate", async (msg) => {
  if (msg.content === "!coins") {
    let user = await db.get("economy", msg.author.id);
    if (!user) {
      user = { coins: 100, level: 1 };
      await db.set("economy", msg.author.id, user);
    }
    msg.reply(\`💰 You have \${user.coins} coins!\`);
  }

  if (msg.content === "!daily") {
    const user = await db.get("economy", msg.author.id) || { coins: 0 };
    await db.update("economy", msg.author.id, { coins: user.coins + 100 });
    msg.reply("✅ You claimed your 100 daily coins!");
  }
});

client.login("YOUR_BOT_TOKEN");`} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
