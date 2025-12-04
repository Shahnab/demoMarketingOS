import React, { useState } from 'react';

// --- Types ---
interface Generation {
    id: string;
    prompt: string;
    timestamp: string;
    status: 'completed' | 'generating' | 'queued';
    type: 'grid' | 'upscale';
    aspectRatio: string;
    images: string[];
}

interface Project {
    id: string;
    name: string;
    count: number;
    active: boolean;
}

type Tab = 'generate' | 'personalize' | 'moodboard' | 'tuner';

// --- Mock Data ---
const MOCK_PROJECTS: Project[] = [
    { id: '1', name: 'Q4 Holiday Campaign', count: 124, active: true },
    { id: '2', name: 'Eco-Friendly Rebrand', count: 45, active: false },
    { id: '3', name: 'SmartWatch Product Shots', count: 89, active: false },
    { id: '4', name: 'Corporate Headshots AI', count: 12, active: false },
];

const MOCK_GENERATIONS: Generation[] = [
    {
        id: 'gen-1',
        prompt: 'luxury perfume bottle on black granite podium, surrounded by floating rose petals, cinematic lighting, macro shot, 8k resolution, product photography --ar 4:5 --v 6.0',
        timestamp: '10:42 AM',
        status: 'completed',
        type: 'grid',
        aspectRatio: '4:5',
        images: [
            'https://images.unsplash.com/photo-1600852306771-c963331af110?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80'
        ]
    },
    {
        id: 'gen-2',
        prompt: 'futuristic sneakers floating in mid-air, neon blue and pink lighting, cyberpunk city background, streetwear aesthetic, high detail --ar 16:9 --stylize 750',
        timestamp: '9:15 AM',
        status: 'completed',
        type: 'upscale',
        aspectRatio: '16:9',
        images: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=80']
    },
    {
        id: 'gen-3',
        prompt: 'minimalist coffee shop branding mockup, kraft paper cup on wooden table, morning sunlight casting shadows, latte art, cozy atmosphere --v 6.0',
        timestamp: 'Yesterday',
        status: 'completed',
        type: 'grid',
        aspectRatio: '1:1',
        images: [
            'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80'
        ]
    }
];

// --- Sub-Components ---

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; count?: number; onClick?: () => void }> = ({ icon, label, active, count, onClick }) => (
    <div onClick={onClick} className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors group ${active ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-neutral-400 hover:bg-white/5 hover:text-white'}`}>
        <div className="flex items-center gap-3">
            {icon}
            <span className="text-sm font-medium">{label}</span>
        </div>
        {count !== undefined && <span className={`text-[10px] px-1.5 py-0.5 rounded ${active ? 'bg-amber-500/20 text-amber-300' : 'bg-white/5 text-neutral-500'}`}>{count}</span>}
    </div>
);

const GenerationCard: React.FC<{ gen: Generation }> = ({ gen }) => {
    return (
        <div className="mb-10 group animate-fadeIn">
            {/* Header */}
            <div className="flex items-start gap-4 mb-3 pl-4 border-l-2 border-transparent group-hover:border-amber-600 transition-colors">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-orange-700 flex items-center justify-center text-xs font-bold text-white shadow-lg">
                    AI
                </div>
                <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                        <span className="font-bold text-white text-sm tracking-wide">Creative Engine</span>
                        <span className="text-[9px] bg-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider border border-amber-500/20">System</span>
                        <span className="text-xs text-neutral-500 ml-1">{gen.timestamp}</span>
                    </div>
                    <div className="mt-1 text-neutral-300 font-medium text-sm leading-relaxed">
                        <span className="opacity-50 font-bold uppercase text-xs tracking-wider mr-2">/Prompt</span>
                        <span className="font-light">{gen.prompt}</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="pl-16">
                {gen.type === 'grid' ? (
                    <div className="grid grid-cols-2 gap-2 rounded-2xl overflow-hidden max-w-2xl border border-white/10 relative bg-black/20 p-2">
                        {gen.images.map((img, idx) => (
                            <div key={idx} className="aspect-video relative group/img cursor-pointer overflow-hidden rounded-lg">
                                <img src={img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105" />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                    <button className="bg-amber-600 hover:bg-amber-500 text-black font-bold py-2 px-6 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all transform scale-90 group-hover/img:scale-100 text-xs uppercase tracking-widest">
                                        Upscale U{idx + 1}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl overflow-hidden max-w-lg border border-white/10 relative group/upscale shadow-2xl">
                        <img src={gen.images[0]} alt="" className="w-full h-auto" />
                        <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover/upscale:opacity-100 transition-opacity">
                             <button className="bg-black/80 hover:bg-black text-white p-2 rounded-lg backdrop-blur-xl border border-white/10">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                             </button>
                        </div>
                    </div>
                )}

                {/* Controls */}
                <div className="mt-4 flex flex-wrap gap-2 max-w-2xl">
                    {gen.type === 'grid' ? (
                        <>
                            {['U1', 'U2', 'U3', 'U4'].map(label => (
                                <button key={label} className="bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/30 text-neutral-400 hover:text-amber-500 text-xs font-bold py-2 px-4 rounded-lg transition-all">{label}</button>
                            ))}
                            <button className="bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/30 text-neutral-400 hover:text-amber-500 text-xs font-bold py-2 px-4 rounded-lg transition-all">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                            </button>
                            <div className="w-full h-0"></div> 
                            {['V1', 'V2', 'V3', 'V4'].map(label => (
                                <button key={label} className="bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/30 text-neutral-400 hover:text-amber-500 text-xs font-bold py-2 px-4 rounded-lg transition-all">{label}</button>
                            ))}
                        </>
                    ) : (
                        <>
                            <button className="bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/30 text-neutral-400 hover:text-amber-500 text-xs font-bold py-2 px-6 rounded-lg transition-all">Vary (Strong)</button>
                            <button className="bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/30 text-neutral-400 hover:text-amber-500 text-xs font-bold py-2 px-6 rounded-lg transition-all">Vary (Subtle)</button>
                            <button className="bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/30 text-neutral-400 hover:text-amber-500 text-xs font-bold py-2 px-6 rounded-lg transition-all">Zoom Out 2x</button>
                            <button className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 hover:text-red-300 text-xs font-bold py-2 px-6 rounded-lg transition-all">❤ Favorite</button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Personalize View ---
const PersonalizeView = () => (
    <div className="p-10 flex flex-col gap-8 h-full overflow-y-auto">
        <div className="border-b border-white/10 pb-6">
            <h2 className="text-3xl font-light text-white mb-2">Style Personalization</h2>
            <p className="text-neutral-400 max-w-2xl">Train the MarketingOS AI on your brand's unique aesthetic by ranking image pairs. This data refines your <code className="bg-amber-500/20 px-2 py-0.5 rounded text-amber-500 font-mono text-xs">--p</code> parameter.</p>
        </div>

        <div className="grid grid-cols-2 gap-8 max-w-5xl h-96">
            <div className="group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-amber-500 transition-all duration-300 shadow-2xl">
                <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1000&q=80" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0" alt="Option A" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-black/60 backdrop-blur-xl px-8 py-3 rounded-full text-white font-bold border border-white/10 group-hover:bg-amber-600 group-hover:border-amber-500 transition-all uppercase tracking-widest text-sm">Select Option A</span>
                </div>
            </div>
            <div className="group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-amber-500 transition-all duration-300 shadow-2xl">
                <img src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=1000&q=80" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0" alt="Option B" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-black/60 backdrop-blur-xl px-8 py-3 rounded-full text-white font-bold border border-white/10 group-hover:bg-amber-600 group-hover:border-amber-500 transition-all uppercase tracking-widest text-sm">Select Option B</span>
                </div>
            </div>
        </div>

        <div className="flex justify-center gap-4 mt-8">
            <button className="bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white px-8 py-3 rounded-lg font-bold uppercase tracking-wider text-xs transition-colors border border-white/5">Skip Pair</button>
            <div className="text-center text-xs text-neutral-500 mt-3 font-mono">24 pairs remaining</div>
        </div>
    </div>
);

// --- Mood Board View ---
const MoodBoardView = () => (
    <div className="p-8 h-full flex flex-col">
        <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/10">
            <div>
                <h2 className="text-2xl font-light text-white">Q4 Campaign Mood Board</h2>
                <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wider">Drag and drop assets to organize creative direction.</p>
            </div>
            <button className="bg-white text-black px-6 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">Save Board</button>
        </div>
        
        <div className="flex-1 bg-[#0a0a0a] rounded-2xl border border-white/5 p-6 relative overflow-hidden bg-[radial-gradient(#222_1px,transparent_1px)] bg-[size:24px_24px] shadow-inner">
            {/* Mock Draggable Items */}
            <div className="absolute top-10 left-10 w-56 h-72 bg-[#1a1a1a] rotate-[-3deg] shadow-2xl p-3 border border-white/10 transform hover:scale-105 transition-transform cursor-grab active:cursor-grabbing group rounded-lg">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80" className="w-full h-52 object-cover mb-3 rounded-md grayscale group-hover:grayscale-0 transition-all duration-500" alt="Portrait" />
                <div className="text-[10px] text-neutral-500 p-1 font-bold uppercase tracking-wider group-hover:text-amber-500 transition-colors">Target Demographic</div>
            </div>
            
            <div className="absolute top-32 left-96 w-64 h-64 bg-[#1a1a1a] rotate-[2deg] shadow-2xl p-3 border border-white/10 transform hover:scale-105 transition-transform cursor-grab active:cursor-grabbing group rounded-lg z-10">
                <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=500&q=80" className="w-full h-48 object-cover mb-3 rounded-md grayscale group-hover:grayscale-0 transition-all duration-500" alt="Event" />
                <div className="text-[10px] text-neutral-500 p-1 font-bold uppercase tracking-wider group-hover:text-amber-500 transition-colors">Event Atmosphere</div>
            </div>

            <div className="absolute bottom-20 right-32 w-72 h-48 bg-[#1a1a1a] rotate-[1deg] shadow-2xl p-6 border-l-4 border-l-amber-500 transform hover:scale-105 transition-transform cursor-grab active:cursor-grabbing group rounded-r-lg">
                <div className="text-sm font-serif text-white italic leading-relaxed">"The future of marketing is not about shouting louder, but whispering the right things to the right people."</div>
                <div className="mt-4 text-[10px] text-amber-500 uppercase font-bold tracking-widest">- Campaign Tagline</div>
            </div>
            
             <div className="absolute top-20 right-20 w-48 h-48 bg-[#1a1a1a] rotate-[6deg] shadow-2xl p-3 border border-white/10 transform hover:scale-105 transition-transform cursor-grab active:cursor-grabbing rounded-lg">
                <img src="https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=500&q=80" className="w-full h-32 object-cover mb-3 rounded-md" alt="Gradient" />
                <div className="text-[10px] text-neutral-500 p-1 font-bold uppercase tracking-wider">Brand Gradients</div>
            </div>
        </div>
    </div>
);

// --- Style Tuner View ---
const StyleTunerView = () => (
    <div className="p-8 h-full overflow-y-auto">
        <div className="mb-8 border-b border-white/10 pb-6">
            <h2 className="text-2xl font-light text-white mb-2">Style Tuner</h2>
            <p className="text-neutral-400 text-sm">Select your preferred aesthetic direction to generate a custom Style Code.</p>
        </div>

        <div className="grid grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="aspect-square bg-[#1a1a1a] rounded-xl border border-white/5 overflow-hidden relative group cursor-pointer hover:border-amber-500/50 transition-all shadow-lg hover:shadow-amber-500/10">
                    <img src={`https://source.unsplash.com/random/400x400?art,design&sig=${i + 100}`} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0" alt="Style Variation" />
                    <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-amber-500 font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity border border-amber-500/30">Style {i+1}</div>
                </div>
            ))}
        </div>

        <div className="fixed bottom-10 right-10">
            <button className="bg-amber-600 hover:bg-amber-500 text-black px-8 py-3 rounded-full font-bold shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all flex items-center gap-3 transform hover:scale-105 text-sm uppercase tracking-wider">
                <span>Create Style Code</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
        </div>
    </div>
);


export const CreativeApp: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('generate');

    return (
        <div className="flex h-full bg-[#050505] text-neutral-200 font-sans selection:bg-amber-500/30 overflow-hidden">
            
            {/* --- Left Sidebar (Project / Nav) --- */}
            <div className="w-72 bg-[#0a0a0a] flex flex-col h-full border-r border-white/10">
                {/* Header */}
                <div className="p-6 border-b border-white/10 shadow-sm bg-[#0a0a0a] z-10">
                    <button className="w-full bg-white text-black font-bold py-3 px-4 rounded-lg transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:bg-neutral-200 hover:scale-105 flex items-center justify-center gap-3 text-xs uppercase tracking-widest">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        New Generation
                    </button>
                </div>

                {/* Import Section */}
                <div className="p-4">
                    <button className="w-full border border-dashed border-white/10 hover:border-amber-500/50 text-neutral-500 hover:text-amber-500 rounded-lg py-4 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:bg-amber-500/5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                        Import Config JSON
                    </button>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
                    <div className="px-3 py-2 text-[10px] font-bold text-neutral-600 uppercase tracking-widest mt-2">Tools</div>
                    <SidebarItem active={activeTab === 'generate'} onClick={() => setActiveTab('generate')} icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} label="Generator" />
                    <SidebarItem active={activeTab === 'personalize'} onClick={() => setActiveTab('personalize')} icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>} label="Personalize" />
                    <SidebarItem active={activeTab === 'tuner'} onClick={() => setActiveTab('tuner')} icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>} label="Style Tuner" />
                    <SidebarItem active={activeTab === 'moodboard'} onClick={() => setActiveTab('moodboard')} icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>} label="Mood Board" />

                    <div className="px-3 py-2 text-[10px] font-bold text-neutral-600 uppercase tracking-widest mt-8">Projects</div>
                    {MOCK_PROJECTS.map(proj => (
                        <SidebarItem 
                            key={proj.id} 
                            icon={<span className={`w-2 h-2 rounded-full ${proj.active ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'bg-neutral-700'}`}></span>} 
                            label={proj.name} 
                            count={proj.count} 
                        />
                    ))}
                </div>

                {/* User Status */}
                <div className="p-4 bg-[#080808] flex items-center gap-3 border-t border-white/10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neutral-800 to-black border border-white/10 flex items-center justify-center text-sm font-bold text-white relative shadow-inner">
                        B
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#080808] rounded-full shadow-[0_0_5px_rgba(34,197,94,0.8)]"></div>
                    </div>
                    <div className="flex-1">
                        <div className="text-sm font-bold text-white tracking-wide">Shahnab</div>
                        <div className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Fast Mode • 12.4h</div>
                    </div>
                    <button className="text-neutral-500 hover:text-white p-2 rounded hover:bg-white/5 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </button>
                </div>
            </div>

            {/* --- Main Feed Area --- */}
            <div className="flex-1 flex flex-col bg-[#050505] relative">
                
                {/* Top Bar */}
                <div className="h-20 border-b border-white/10 flex items-center px-8 justify-between bg-[#050505]/90 backdrop-blur-md z-10">
                    <div className="flex items-center gap-4 text-white font-light text-xl tracking-tight">
                        <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" /></svg>
                        <span className="font-medium">
                            {activeTab === 'generate' && 'Marketing Assets Gen'}
                            {activeTab === 'personalize' && 'Style Personalization'}
                            {activeTab === 'moodboard' && 'Campaign Moodboard'}
                            {activeTab === 'tuner' && 'Style Tuner v1'}
                        </span>
                        <span className="text-[10px] font-bold text-neutral-500 px-2 py-1 border border-white/10 rounded uppercase tracking-widest ml-2">Midjourney v6.0</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="w-72 relative">
                            <input type="text" placeholder="Search Assets..." className="w-full bg-[#1a1a1a] text-xs px-4 py-2.5 rounded-full text-neutral-200 border border-white/5 focus:ring-1 focus:ring-amber-500/50 transition-all focus:bg-black placeholder-neutral-600" />
                            <svg className="w-3.5 h-3.5 text-neutral-500 absolute right-4 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                    </div>
                </div>

                {/* Content based on Active Tab */}
                {activeTab === 'generate' && (
                    <>
                        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-12 pb-40">
                            {/* Welcome Message */}
                            <div className="text-center py-16 border-b border-white/5">
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-600 to-black flex items-center justify-center text-3xl font-bold text-white shadow-[0_0_40px_rgba(245,158,11,0.3)] mx-auto mb-8 border border-white/10">AI</div>
                                <h1 className="text-4xl font-light text-white mb-4 tracking-tight">MarketingOS Creative Engine</h1>
                                <p className="text-neutral-500 max-w-lg mx-auto text-sm uppercase tracking-widest font-bold">Generate high-fidelity assets using state-of-the-art AI models.</p>
                            </div>

                            {MOCK_GENERATIONS.map(gen => (
                                <GenerationCard key={gen.id} gen={gen} />
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-8 bg-gradient-to-t from-[#050505] via-[#050505] to-transparent z-20 absolute bottom-0 left-0 right-0">
                            <div className="bg-[#0a0a0a]/90 backdrop-blur-xl rounded-2xl p-4 flex flex-col gap-4 shadow-2xl border border-white/10 ring-1 ring-white/5">
                                
                                {/* Parameter Chips */}
                                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar px-1">
                                    {['--ar 16:9', '--v 6.0', '--stylize 250', '--raw', '--tile'].map(param => (
                                        <button key={param} className="flex-shrink-0 text-[10px] font-bold bg-[#1a1a1a] hover:bg-white/10 text-neutral-400 hover:text-white px-3 py-1.5 rounded transition-colors border border-white/5 uppercase tracking-wide">
                                            {param}
                                        </button>
                                    ))}
                                    <button className="flex-shrink-0 text-[10px] font-bold bg-amber-500/10 text-amber-500 px-3 py-1.5 rounded border border-amber-500/20 hover:bg-amber-500/20 transition-colors uppercase tracking-wide">+ Add Parameter</button>
                                </div>

                                {/* Input Field */}
                                <div className="flex items-center gap-4 px-4 bg-[#151515] rounded-xl h-14 border border-white/5 hover:border-white/10 transition-colors shadow-inner">
                                    <button className="text-neutral-500 hover:text-white transition-colors h-8 w-8 flex items-center justify-center rounded-full hover:bg-white/5">
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" /></svg>
                                    </button>
                                    
                                    <div className="flex-1 relative h-full flex items-center">
                                        <span className="text-amber-500 font-bold select-none text-xs mr-3 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20">/imagine</span>
                                        <input 
                                            type="text" 
                                            className="flex-1 bg-transparent border-none text-neutral-200 focus:ring-0 text-sm placeholder-neutral-600 h-full font-light"
                                            placeholder="Describe the asset you want to generate..."
                                        />
                                    </div>

                                    <button className="p-2 rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </button>
                                </div>
                            </div>
                            <div className="text-center mt-4 flex items-center justify-center gap-2 opacity-50">
                                <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">System Ready</span>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'personalize' && <PersonalizeView />}
                {activeTab === 'moodboard' && <MoodBoardView />}
                {activeTab === 'tuner' && <StyleTunerView />}

            </div>
        </div>
    );
};