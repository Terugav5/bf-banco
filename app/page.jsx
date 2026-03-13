'use client';
import Link from 'next/link';
import { Database, Zap, Shield, Code2, ArrowRight, Terminal, Globe } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-dark-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database size={20} className="text-blue-500" />
            <span className="font-bold text-white font-mono">DiscordDB</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/docs" className="text-gray-400 hover:text-white text-sm transition-colors">Docs</Link>
            <Link href="/login" className="btn-secondary text-sm px-3 py-1.5">Login</Link>
            <Link href="/register" className="btn-primary text-sm px-3 py-1.5">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-10" 
               style={{ background: 'radial-gradient(ellipse, #3B82F6 0%, transparent 70%)' }} />
        </div>
        
        <div className="relative max-w-3xl mx-auto animate-fade-in">
          <div className="badge bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Serverless · No external DB required
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Database for your<br />
            <span className="gradient-text">Discord Bots</span>
          </h1>
          
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Store, read, update and delete data from your Discord bots via a simple REST API. 
            No setup required — just generate your API key and start building.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/register" className="btn-primary flex items-center gap-2 px-6 py-3 text-base">
              Start for Free <ArrowRight size={16} />
            </Link>
            <Link href="/docs" className="btn-secondary flex items-center gap-2 px-6 py-3 text-base">
              <Terminal size={16} /> View Docs
            </Link>
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="card rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-dark-border">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="text-xs text-gray-500 ml-2 font-mono">bot.js</span>
            </div>
            <pre className="p-6 text-sm overflow-x-auto">
              <code>{`const axios = require("axios");

// Save user coins
await axios.post("https://yoursite.vercel.app/api/set", {
  apiKey: "sk_your_api_key_here",
  collection: "economy",
  key: "user_123",
  data: { coins: 500, level: 10, xp: 200 }
});

// Get user data
const res = await axios.get("https://yoursite.vercel.app/api/get", {
  params: { 
    apiKey: "sk_your_api_key_here",
    collection: "economy",
    key: "user_123" 
  }
});

console.log(res.data); // { coins: 500, level: 10, xp: 200 }`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: 'Lightning Fast', desc: 'Serverless architecture on Vercel or Netlify. Sub-100ms response times for your bots.' },
            { icon: Shield, title: 'API Key Auth', desc: 'Generate unique API keys per project. Rate limiting and validation included.' },
            { icon: Code2, title: 'Simple REST API', desc: 'GET, POST, PUT, DELETE endpoints. Works with any language or framework.' },
            { icon: Database, title: 'Collections', desc: 'Organize data in collections: economy, inventory, levels — each is a JSON file.' },
            { icon: Globe, title: 'No External DB', desc: 'Data stored as JSON files. Deploy anywhere without MongoDB or Firebase setup.' },
            { icon: Terminal, title: 'Full Dashboard', desc: 'Manage collections, view records, and monitor API usage from the web UI.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card hover:border-blue-500/40 transition-colors group">
              <Icon size={20} className="text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center">
        <div className="max-w-md mx-auto card glow">
          <Database size={32} className="text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">Ready to start?</h2>
          <p className="text-gray-400 text-sm mb-6">Create your account and get an API key in seconds.</p>
          <Link href="/register" className="btn-primary w-full flex items-center justify-center gap-2 py-3">
            Create Free Account <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-dark-border py-8 px-6 text-center">
        <p className="text-gray-600 text-sm font-mono">DiscordDB — Built for Discord Bots</p>
      </footer>
    </main>
  );
}
