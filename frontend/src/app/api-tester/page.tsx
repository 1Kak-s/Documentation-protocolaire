/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useState } from 'react';
import Link from 'next/link';
import MiniRobot from '@/components/MiniRobot';

interface User {
id: number;
firstName: string;
name: string;
mail: string;
birthDate: string;
created_at?: string;
}

interface ApiResponse {
success: boolean;
data?: User | User[];
error?: string;
status: number;
}

export default function ApiTester() {
const [activeTab, setActiveTab] = useState<'GET' | 'POST' | 'PATCH' | 'DELETE'>('GET');
const [response, setResponse] = useState<ApiResponse | null>(null);
const [loading, setLoading] = useState(false);

    // Form states
const [userId, setUserId] = useState('');
const [formData, setFormData] = useState({
    firstName: '',
    name: '',
    mail: '',
    password: '',
    birthDate: ''
});

const API_URL = 'http://localhost:3000/users';

const executeRequest = async () => {
    setLoading(true);
    setResponse(null);
    
    try {
    let res: Response;
    let url = API_URL;
    
    switch (activeTab) {
        case 'GET':
        url = userId ? `${API_URL}/${userId}` : API_URL;
        res = await fetch(url);
        break;
        case 'POST':
        res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
            ...formData,
            password_hash: formData.password
            })
        });
        break;
        case 'PATCH':
        if (!userId) {
            setResponse({ success: false, error: 'ID requis pour modifier', status: 400 });
            setLoading(false);
            return;
        }
        res = await fetch(`${API_URL}/${userId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(
            Object.fromEntries(
                Object.entries(formData).filter(([_, v]) => v !== '')
            )
            )
        });
        break;
        case 'DELETE':
        if (!userId) {
            setResponse({ success: false, error: 'ID requis pour supprimer', status: 400 });
            setLoading(false);
            return;
        }
        res = await fetch(`${API_URL}/${userId}`, { method: 'DELETE' });
        break;
        default:
        return;
    }
    
    const data = res.status !== 204 ? await res.json().catch(() => null) : null;
    setResponse({
        success: res.ok,
        data: data,
        status: res.status
    });
    } catch (error) {
    setResponse({
        success: false,
        error: 'Erreur de connexion à l\'API. Vérifiez que le backend est lancé.',
        status: 0
    });
    }
    
    setLoading(false);
};

const tabs = [
    { method: 'GET' as const, color: 'from-emerald-500 to-teal-600', desc: 'Récupérer' },
    { method: 'POST' as const, color: 'from-blue-500 to-indigo-600', desc: 'Créer' },
    { method: 'PATCH' as const, color: 'from-amber-500 to-orange-600', desc: 'Modifier' },
    { method: 'DELETE' as const, color: 'from-rose-500 to-red-600', desc: 'Supprimer' }
];

const currentTab = tabs.find(t => t.method === activeTab)!;

return (
    <main className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      {/* Background effects */}
    <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]" />
        <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
        }}
        />
    </div>

      {/* Header */}
    <header className="relative z-10 border-b border-white/10 backdrop-blur-xl bg-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link 
            href="/"
            className="flex items-center gap-3 group"
        >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
            <span className="text-l">API</span>
            </div>
            <div>
            <h1 className="font-bold tracking-tight">ETNA API</h1>
            <p className="text-xs text-white/50">Interface de test</p>
            </div>
        </Link>
        
        <a 
            href="http://localhost:3000/api-docs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
        >
            Swagger Docs ↗
        </a>
        </div>
    </header>

      {/* Main content */}
    <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        
        {/* Method tabs */}
        <div className="flex gap-2 mb-8">
        {tabs.map((tab) => (
            <button
            key={tab.method}
            onClick={() => setActiveTab(tab.method)}
            className={`
                relative px-6 py-3 rounded-xl font-mono text-sm font-bold transition-all duration-300
                ${activeTab === tab.method 
                ? `bg-gradient-to-r ${tab.color} shadow-lg shadow-${tab.color.split('-')[1]}-500/25` 
                : 'bg-white/5 hover:bg-white/10 text-white/60 hover:text-white'
                }
            `}
            >
            <span className="relative z-10">{tab.method}</span>
            {activeTab === tab.method && (
                <span className="block text-[10px] font-normal opacity-80 mt-0.5">
                {tab.desc}
                </span>
            )}
            </button>
        ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
        
          {/* Request panel */}
        <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${currentTab.color}`} />
                Requête {activeTab}
            </h2>
            
              {/* Endpoint preview */}
            <div className="mb-6 p-3 rounded-lg bg-black/40 border border-white/5 font-mono text-sm">
                <span className="text-white/40">http://localhost:3000</span>
                <span className="text-white">/users</span>
                {(activeTab !== 'POST' && userId) && (
                <span className="text-purple-400">/{userId || ':id'}</span>
                )}
            </div>

              {/* ID field for GET one, PATCH, DELETE */}
            {activeTab !== 'POST' && (
                <div className="mb-4">
                <label className="block text-sm text-white/60 mb-2">
                    ID Utilisateur {activeTab === 'GET' ? '(optionnel - vide = tous)' : '(requis)'}
                </label>
                <input
                    type="text"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder="ex: 1"
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                />
                </div>
            )}

              {/* Form fields for POST and PATCH */}
            {(activeTab === 'POST' || activeTab === 'PATCH') && (
                <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                    <label className="block text-sm text-white/60 mb-2">Prénom</label>
                    <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                        placeholder="Emmanuel"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                    />
                    </div>
                    <div>
                    <label className="block text-sm text-white/60 mb-2">Nom</label>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Macron"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                    />
                    </div>
                </div>
                
                <div>
                    <label className="block text-sm text-white/60 mb-2">Email</label>
                    <input
                    type="email"
                    value={formData.mail}
                    onChange={(e) => setFormData({...formData, mail: e.target.value})}
                    placeholder="Emmanuel.macron@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                    />
                </div>


                <div>
                    <label className="block text-sm text-white/60 mb-2">Date de naissance</label>
                    <input
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                    />
                </div>
                </div>
            )}

              {/* Execute button */}
            <button
                onClick={executeRequest}
                disabled={loading}
                className={`
                w-full mt-6 py-4 rounded-xl font-bold text-white
                bg-gradient-to-r ${currentTab.color}
                hover:opacity-90 active:scale-[0.98] transition-all
                disabled:opacity-50 disabled:cursor-not-allowed
                shadow-lg
                `}
            >
                {loading ? (
                <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Envoi en cours...
                </span>
                ) : (
                `Exécuter ${activeTab}`
                )}
            </button>
            </div>
        </div>

          {/* Response panel */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white/40" />
            Réponse
            </h2>
            
            {response ? (
            <div className="space-y-4">
                {/* Status badge */}
                <div className="flex items-center gap-3">
                <span className={`
                    px-3 py-1 rounded-full text-sm font-mono font-bold
                    ${response.success 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    }
                `}>
                    {response.status || 'ERR'}
                </span>
                <span className="text-sm text-white/60">
                    {response.success ? 'Succès' : 'Erreur'}
                </span>
                </div>

                {/* Response body */}
                <div className="relative">
                <pre className="p-4 rounded-xl bg-black/60 border border-white/5 overflow-auto max-h-[400px] text-sm font-mono">
                    <code className={response.success ? 'text-emerald-300' : 'text-rose-300'}>
                    {response.error 
                        ? response.error 
                        : JSON.stringify(response.data, null, 2)
                    }
                    </code>
                </pre>
                </div>
            </div>
            ) : (
            <div className="h-64 flex items-center justify-center text-white/30">
                <div className="text-center">
                <div className="text-4xl mb-3">◇</div>
                <p>Exécutez une requête pour voir la réponse</p>
                </div>
            </div>
            )}
        </div>
        </div>

        {/* Quick reference */}
        <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10">
        <h3 className="font-semibold mb-4">Référence rapide des endpoints</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-sm">
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <span className="text-emerald-400 font-bold">GET</span>
            <span className="text-white/60"> /users</span>
            <p className="text-xs text-white/40 mt-1">Liste tous les utilisateurs</p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <span className="text-emerald-400 font-bold">GET</span>
            <span className="text-white/60"> /users/:id</span>
            <p className="text-xs text-white/40 mt-1">Récupère un utilisateur</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <span className="text-blue-400 font-bold">POST</span>
            <span className="text-white/60"> /users</span>
            <p className="text-xs text-white/40 mt-1">Crée un utilisateur</p>
            </div>
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <span className="text-amber-400 font-bold">PATCH</span>
            <span className="text-white/60"> /users/:id</span>
            <p className="text-xs text-white/40 mt-1">Modifie un utilisateur</p>
            </div>
        </div>
        </div>
    </div>
    <MiniRobot />
    </main>
);
}