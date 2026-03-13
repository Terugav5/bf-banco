'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  Database, Key, Layers, Activity, Plus, Trash2, Copy, RefreshCw,
  LogOut, Eye, EyeOff, ChevronDown, ChevronRight, X, BarChart2
} from 'lucide-react';

function Sidebar({ active, setActive, user, onLogout }) {
  const nav = [
    { id: 'overview', label: 'Overview', icon: BarChart2 },
    { id: 'collections', label: 'Collections', icon: Database },
    { id: 'apikeys', label: 'API Keys', icon: Key },
    { id: 'docs', label: 'Documentation', icon: Layers },
  ];
  return (
    <aside className="w-60 h-screen fixed left-0 top-0 glass border-r border-dark-border flex flex-col z-20">
      <div className="p-5 border-b border-dark-border">
        <div className="flex items-center gap-2">
          <Database size={18} className="text-blue-500" />
          <span className="font-bold text-white font-mono">DiscordDB</span>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {nav.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActive(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
              active === id
                ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}>
            <Icon size={16} />
            {label}
          </button>
        ))}
      </nav>
      <div className="p-3 border-t border-dark-border">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-7 h-7 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
            <span className="text-xs text-blue-400 font-bold">{user?.name?.[0]?.toUpperCase()}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
        </div>
        <button onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-500 hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10">
          <LogOut size={14} /> Sign out
        </button>
      </div>
    </aside>
  );
}

function StatCard({ label, value, icon: Icon, color = 'blue' }) {
  const colors = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    green: 'text-green-400 bg-green-500/10 border-green-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    yellow: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  };
  return (
    <div className="card hover:border-blue-500/30 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2 rounded-lg border ${colors[color]}`}>
          <Icon size={16} className={colors[color].split(' ')[0]} />
        </div>
      </div>
      <p className="text-2xl font-bold text-white font-mono">{value ?? '—'}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

function OverviewTab({ stats, apiKeys }) {
  const totalCalls = apiKeys.reduce((s, k) => s + (k.calls || 0), 0);
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">Overview</h2>
        <p className="text-sm text-gray-500">Your database at a glance</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Collections" value={stats?.totalCollections ?? 0} icon={Database} color="blue" />
        <StatCard label="Total Records" value={stats?.totalRecords ?? 0} icon={Layers} color="green" />
        <StatCard label="API Keys" value={apiKeys.length} icon={Key} color="purple" />
        <StatCard label="Total API Calls" value={totalCalls} icon={Activity} color="yellow" />
      </div>

      {stats?.collections?.length > 0 && (
        <div className="card">
          <h3 className="text-sm font-semibold text-white mb-4">Collections</h3>
          <div className="space-y-2">
            {stats.collections.map(col => (
              <div key={col.name} className="flex items-center justify-between py-2 border-b border-dark-border last:border-0">
                <div className="flex items-center gap-2">
                  <Database size={14} className="text-blue-400" />
                  <span className="text-sm font-mono text-gray-300">{col.name}</span>
                </div>
                <span className="badge bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {col.count} records
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CollectionsTab({ stats, token }) {
  const [newName, setNewName] = useState('');
  const [selected, setSelected] = useState(null);
  const [records, setRecords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('{}');

  async function viewCollection(name) {
    setSelected(name);
    setLoading(true);
    try {
      const res = await fetch(`/api/collections/data?collection=${name}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setRecords(data.data || {});
    } catch {
      toast.error('Failed to load records');
    } finally {
      setLoading(false);
    }
  }

  async function createCollection() {
    if (!newName.trim()) return;
    try {
      const res = await fetch('/api/collections/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: newName.trim() })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success(`Collection "${newName}" created`);
      setNewName('');
      window.location.reload();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function addRecord() {
    if (!newKey || !selected) return;
    try {
      const parsed = JSON.parse(newVal);
      const res = await fetch('/api/collections/record', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ collection: selected, key: newKey, data: parsed })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success('Record added');
      setNewKey('');
      setNewVal('{}');
      viewCollection(selected);
    } catch (err) {
      toast.error(err.message || 'Invalid JSON');
    }
  }

  async function deleteRec(key) {
    try {
      const res = await fetch('/api/collections/record', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ collection: selected, key })
      });
      if (!res.ok) throw new Error('Failed');
      toast.success('Record deleted');
      viewCollection(selected);
    } catch {
      toast.error('Failed to delete record');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">Collections</h2>
          <p className="text-sm text-gray-500">Manage your data collections</p>
        </div>
        <div className="flex items-center gap-2">
          <input className="input-field w-48 py-2 text-sm" placeholder="collection_name"
            value={newName} onChange={e => setNewName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && createCollection()} />
          <button onClick={createCollection} className="btn-primary flex items-center gap-1 py-2">
            <Plus size={14} /> Create
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-2">
          {stats?.collections?.length === 0 && (
            <div className="card text-center py-8">
              <Database size={24} className="text-gray-600 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No collections yet</p>
            </div>
          )}
          {stats?.collections?.map(col => (
            <button key={col.name} onClick={() => viewCollection(col.name)}
              className={`w-full text-left card py-3 px-4 hover:border-blue-500/40 transition-all flex items-center justify-between group ${
                selected === col.name ? 'border-blue-500/60 bg-blue-500/5' : ''
              }`}>
              <div className="flex items-center gap-2">
                <Database size={14} className="text-blue-400" />
                <span className="text-sm font-mono text-gray-300">{col.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600">{col.count}</span>
                <ChevronRight size={14} className="text-gray-600 group-hover:text-blue-400 transition-colors" />
              </div>
            </button>
          ))}
        </div>

        {selected && (
          <div className="lg:col-span-2 card space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-blue-400 text-sm">{selected}</h3>
              <button onClick={() => setSelected(null)} className="text-gray-600 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <input className="input-field py-2 text-xs" placeholder="key"
                value={newKey} onChange={e => setNewKey(e.target.value)} />
              <input className="input-field py-2 text-xs col-span-2" placeholder='{"field": "value"}'
                value={newVal} onChange={e => setNewVal(e.target.value)} />
            </div>
            <button onClick={addRecord} className="btn-primary text-sm py-2 flex items-center gap-1">
              <Plus size={13} /> Add Record
            </button>

            {loading ? (
              <div className="text-center py-8 text-gray-600 text-sm">Loading...</div>
            ) : records && Object.keys(records).length === 0 ? (
              <div className="text-center py-8 text-gray-600 text-sm">No records yet</div>
            ) : records && (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {Object.entries(records).map(([k, v]) => (
                  <div key={k} className="flex items-start gap-3 p-3 bg-dark-hover rounded-lg border border-dark-border">
                    <span className="text-xs font-mono text-blue-400 shrink-0">{k}</span>
                    <pre className="text-xs text-gray-400 flex-1 overflow-x-auto">{JSON.stringify(v, null, 2)}</pre>
                    <button onClick={() => deleteRec(k)} className="text-gray-600 hover:text-red-400 transition-colors shrink-0">
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ApiKeysTab({ apiKeys, onGenerate, onDelete }) {
  const [visible, setVisible] = useState({});

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">API Keys</h2>
          <p className="text-sm text-gray-500">Manage access keys for your bots</p>
        </div>
        <button onClick={onGenerate} className="btn-primary flex items-center gap-1.5 py-2 text-sm">
          <Plus size={14} /> Generate Key
        </button>
      </div>

      {apiKeys.length === 0 ? (
        <div className="card text-center py-12">
          <Key size={28} className="text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 text-sm font-medium">No API keys yet</p>
          <p className="text-gray-600 text-xs mt-1">Generate one to connect your Discord bot</p>
        </div>
      ) : (
        <div className="space-y-3">
          {apiKeys.map(k => (
            <div key={k.id} className="card flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                <Key size={14} className="text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <code className="text-xs font-mono text-gray-300">
                    {visible[k.id] ? k.key : k.key.slice(0, 8) + '••••••••••••••••'}
                  </code>
                  <button onClick={() => setVisible(v => ({ ...v, [k.id]: !v[k.id] }))}
                    className="text-gray-600 hover:text-gray-300 transition-colors">
                    {visible[k.id] ? <EyeOff size={12} /> : <Eye size={12} />}
                  </button>
                  <button onClick={() => { navigator.clipboard.writeText(k.key); toast.success('Copied!'); }}
                    className="text-gray-600 hover:text-blue-400 transition-colors">
                    <Copy size={12} />
                  </button>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <span>{k.calls || 0} calls</span>
                  <span>·</span>
                  <span>Created {new Date(k.createdAt).toLocaleDateString()}</span>
                  {k.lastUsed && <><span>·</span><span>Last used {new Date(k.lastUsed).toLocaleDateString()}</span></>}
                </div>
              </div>
              <button onClick={() => onDelete(k.id)}
                className="text-gray-600 hover:text-red-400 transition-colors shrink-0">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function DocsTab() {
  const [copied, setCopied] = useState(null);
  const copy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    toast.success('Copied!');
    setTimeout(() => setCopied(null), 2000);
  };

  const codeBlock = (id, code) => (
    <div className="relative">
      <pre className="bg-dark-hover border border-dark-border rounded-lg p-4 text-xs font-mono text-gray-300 overflow-x-auto">{code}</pre>
      <button onClick={() => copy(code, id)}
        className="absolute top-2 right-2 text-gray-600 hover:text-blue-400 transition-colors">
        <Copy size={13} />
      </button>
    </div>
  );

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">Documentation</h2>
        <p className="text-sm text-gray-500">How to use DiscordDB in your bots</p>
      </div>

      {[
        {
          title: 'Save Data (POST /api/set)',
          code: `const axios = require("axios");

await axios.post("https://yoursite.vercel.app/api/set", {
  apiKey: "sk_your_key_here",
  collection: "economy",
  key: "user_123",
  data: { coins: 500, level: 10, xp: 200 }
});`
        },
        {
          title: 'Get Data (GET /api/get)',
          code: `const res = await axios.get("https://yoursite.vercel.app/api/get", {
  params: {
    apiKey: "sk_your_key_here",
    collection: "economy",
    key: "user_123"
  }
});

console.log(res.data.data); // { coins: 500, level: 10 }`
        },
        {
          title: 'Update Data (PUT /api/update)',
          code: `await axios.put("https://yoursite.vercel.app/api/update", {
  apiKey: "sk_your_key_here",
  collection: "economy",
  key: "user_123",
  data: { coins: 750 }  // Merges with existing data
});`
        },
        {
          title: 'Delete Data (DELETE /api/delete)',
          code: `await axios.delete("https://yoursite.vercel.app/api/delete", {
  data: {
    apiKey: "sk_your_key_here",
    collection: "economy",
    key: "user_123"
  }
});`
        },
      ].map(({ title, code }) => (
        <div key={title} className="space-y-2">
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          {codeBlock(title, code)}
        </div>
      ))}

      <div className="card bg-blue-500/5 border-blue-500/20">
        <h3 className="text-sm font-semibold text-blue-400 mb-2">Response Format</h3>
        <pre className="text-xs font-mono text-gray-400">{`// Success
{ "success": true, "collection": "economy", "key": "user_123", "data": { ... } }

// Error
{ "error": "Invalid API key" }`}</pre>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [active, setActive] = useState('overview');
  const [stats, setStats] = useState(null);
  const [apiKeys, setApiKeys] = useState([]);

  useEffect(() => {
    const t = localStorage.getItem('token');
    const u = localStorage.getItem('user');
    if (!t || !u) { router.push('/login'); return; }
    setToken(t);
    setUser(JSON.parse(u));
  }, [router]);

  const loadData = useCallback(async () => {
    if (!token) return;
    try {
      const [statsRes, keysRes] = await Promise.all([
        fetch('/api/collections/stats', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/keys', { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      const s = await statsRes.json();
      const k = await keysRes.json();
      setStats(s);
      setApiKeys(k.keys || []);
    } catch {}
  }, [token]);

  useEffect(() => { loadData(); }, [loadData]);

  function logout() {
    localStorage.clear();
    router.push('/login');
  }

  async function generateKey() {
    try {
      const res = await fetch('/api/keys/generate', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success('API key generated!');
      loadData();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function deleteKey(keyId) {
    try {
      const res = await fetch('/api/keys/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ keyId })
      });
      if (!res.ok) throw new Error();
      toast.success('Key deleted');
      loadData();
    } catch {
      toast.error('Failed to delete key');
    }
  }

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className="text-gray-600 text-sm">Loading...</div>
    </div>
  );

  return (
    <div style={{ background: 'var(--bg)' }} className="min-h-screen">
      <Sidebar active={active} setActive={setActive} user={user} onLogout={logout} />
      <main className="ml-60 p-8 min-h-screen">
        <div className="max-w-5xl animate-fade-in">
          {active === 'overview' && <OverviewTab stats={stats} apiKeys={apiKeys} />}
          {active === 'collections' && <CollectionsTab stats={stats} token={token} />}
          {active === 'apikeys' && <ApiKeysTab apiKeys={apiKeys} onGenerate={generateKey} onDelete={deleteKey} />}
          {active === 'docs' && <DocsTab />}
        </div>
      </main>
    </div>
  );
}
