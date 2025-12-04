import React, { useState } from 'react';

// --- Media Buying App ---
export const MediaApp: React.FC = () => {
    const [activeProject, setActiveProject] = useState('Global Q4');

    return (
        <div className="flex h-full bg-[#050505] text-white font-sans overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 bg-[#0a0a0a] border-r border-white/10 flex flex-col flex-shrink-0">
                <div className="p-6 border-b border-white/10">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">Media Projects</h2>
                </div>
                <div className="p-4 space-y-1">
                    {['Global Q4', 'Product Launch', 'Brand Awareness', 'Retargeting Ops'].map(proj => (
                        <div 
                            key={proj}
                            onClick={() => setActiveProject(proj)}
                            className={`px-4 py-3 rounded-lg cursor-pointer text-sm font-medium transition-all ${
                                activeProject === proj ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            {proj}
                        </div>
                    ))}
                </div>
                
                {/* AI Optimization Log */}
                <div className="mt-auto p-4 border-t border-white/10 bg-[#080808]">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]"></div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">AI Auto-Bidder Active</span>
                    </div>
                    <div className="space-y-3 text-[10px] text-neutral-400 font-mono h-32 overflow-hidden relative">
                        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none"></div>
                        <div className="flex items-center gap-3">
                            <span className="text-neutral-600">10:42</span>
                            <span>Bid <span className="text-green-500">+5%</span> on "SaaS" keyword</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-neutral-600">10:40</span>
                            <span>Excluded placement: mobile-game</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-neutral-600">10:38</span>
                            <span>Creative #4 <span className="text-red-500">fatigue detected</span></span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-neutral-600">10:35</span>
                            <span>Budget shift: Meta &rarr; LinkedIn</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-[#050505]">
                {/* Header */}
                <div className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-[#0a0a0a]/90 backdrop-blur-md z-10">
                    <div>
                        <h2 className="text-xl font-light text-white tracking-tight">{activeProject} Dashboard</h2>
                        <div className="flex items-center gap-2 text-[10px] text-neutral-500 uppercase tracking-widest mt-1">
                            <span>Last updated 2m ago</span>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-5 py-2 bg-white/5 hover:bg-white/10 text-neutral-300 text-xs font-bold rounded border border-white/10 transition-colors flex items-center gap-2 uppercase tracking-wide">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
                            Filters
                        </button>
                        <button className="px-5 py-2 bg-white text-black text-xs font-bold rounded shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-neutral-200 transition-all flex items-center gap-2 uppercase tracking-wide">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                            Export
                        </button>
                    </div>
                </div>

                {/* Dashboard Scroll Area */}
                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                    
                    {/* AI Insights & Actions */}
                    <div className="mb-10">
                        <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                            <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            Copilot Recommendations
                        </h3>
                        <div className="grid grid-cols-3 gap-6">
                            {/* Recommendation 1 */}
                            <div className="bg-[#0a0a0a] border border-amber-500/20 rounded-xl p-6 flex flex-col shadow-lg relative overflow-hidden group hover:border-amber-500/40 transition-colors">
                                <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                                <div className="flex justify-between items-start mb-4">
                                    <span className="bg-amber-500/10 text-amber-500 text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wide border border-amber-500/20">Budget Opt</span>
                                    <span className="text-[10px] text-neutral-500 font-mono">98% Conf.</span>
                                </div>
                                <p className="text-sm font-light text-neutral-200 mb-6 leading-relaxed">Shift <span className="text-white font-bold">$1,200</span> from Facebook to LinkedIn to maximize ROAS.</p>
                                <div className="mt-auto flex gap-3">
                                    <button className="flex-1 bg-amber-600 hover:bg-amber-500 text-black text-xs font-bold py-2 rounded transition-colors uppercase tracking-wide">Apply Shift</button>
                                    <button className="px-4 bg-white/5 hover:bg-white/10 text-neutral-400 rounded transition-colors text-xs font-bold uppercase">Dismiss</button>
                                </div>
                            </div>

                            {/* Recommendation 2 */}
                            <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 flex flex-col shadow-lg relative overflow-hidden group hover:border-white/20 transition-colors">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="bg-red-500/10 text-red-400 text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wide border border-red-500/20">Creative Alert</span>
                                    <span className="text-[10px] text-neutral-500 font-mono">High Urgency</span>
                                </div>
                                <p className="text-sm font-light text-neutral-200 mb-6 leading-relaxed">Creative Set #4 is experiencing fatigue. CTR dropped by <span className="text-red-400 font-bold">15%</span>.</p>
                                <div className="mt-auto flex gap-3">
                                    <button className="flex-1 bg-red-900/30 hover:bg-red-900/50 border border-red-500/30 text-red-200 text-xs font-bold py-2 rounded transition-colors uppercase tracking-wide">Pause Creative</button>
                                    <button className="px-4 bg-white/5 hover:bg-white/10 text-neutral-400 rounded transition-colors text-xs font-bold uppercase">Ignore</button>
                                </div>
                            </div>

                            {/* Recommendation 3 */}
                            <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 flex flex-col shadow-lg relative overflow-hidden group hover:border-white/20 transition-colors">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="bg-blue-500/10 text-blue-400 text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wide border border-blue-500/20">Discovery</span>
                                    <span className="text-[10px] text-neutral-500 font-mono">New Segment</span>
                                </div>
                                <p className="text-sm font-light text-neutral-200 mb-6 leading-relaxed">Found overlap with <span className="text-white font-bold">"Cloud Architects"</span>. Est. Reach: 45k.</p>
                                <div className="mt-auto flex gap-3">
                                    <button className="flex-1 bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2 rounded transition-colors uppercase tracking-wide">Create Segment</button>
                                    <button className="px-4 bg-white/5 hover:bg-white/10 text-neutral-400 rounded transition-colors text-xs font-bold uppercase">View</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Key Metrics Row */}
                    <div className="grid grid-cols-4 gap-6 mb-10">
                        {[
                            { label: 'Total Spend', value: '$142,304', trend: '+12%', color: 'text-white' },
                            { label: 'Impressions', value: '2.4M', trend: '+8%', color: 'text-amber-500' },
                            { label: 'Avg. CPC', value: '$1.42', trend: '-3%', color: 'text-neutral-300' },
                            { label: 'ROAS', value: '3.8x', trend: '+0.5', color: 'text-green-400' },
                        ].map((stat, i) => (
                            <div key={i} className="bg-[#0a0a0a] p-6 rounded-xl border border-white/5 hover:border-white/15 transition-all shadow-md group">
                                <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold mb-3">{stat.label}</div>
                                <div className={`text-3xl font-light ${stat.color} mb-3 tracking-tight`}>{stat.value}</div>
                                <div className={`text-[10px] font-mono ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                                    {stat.trend} <span className="text-neutral-600">vs last 30d</span>
                                </div>
                                {/* Mini Sparkline */}
                                <div className="h-1 w-full bg-white/5 mt-5 rounded-full overflow-hidden">
                                    <div className="h-full bg-neutral-600 group-hover:bg-amber-500 transition-colors duration-500" style={{ width: `${60 + Math.random() * 40}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-3 gap-6 mb-10 h-80">
                        {/* Main Line Chart */}
                        <div className="col-span-2 bg-[#0a0a0a] rounded-xl border border-white/5 p-8 flex flex-col relative overflow-hidden shadow-md">
                            <div className="flex justify-between items-start mb-8">
                                <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Spend vs Forecast</h3>
                                <div className="flex gap-6">
                                    <div className="flex items-center gap-2 text-[10px] text-neutral-400 uppercase font-bold"><div className="w-2 h-2 rounded-full bg-amber-600"></div> Actual</div>
                                    <div className="flex items-center gap-2 text-[10px] text-neutral-400 uppercase font-bold"><div className="w-2 h-2 rounded-full bg-neutral-600 border border-dashed border-white/50"></div> AI Predicted</div>
                                </div>
                            </div>
                            
                            <div className="flex-1 flex items-end gap-2 relative z-10 px-2">
                                {/* SVG Trend Lines */}
                                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-80" preserveAspectRatio="none">
                                    {/* Actual Data (Solid Amber) */}
                                    <path d="M0,200 C50,150 150,180 200,100 S300,120 400,50 S600,80 650,40" stroke="#d97706" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
                                    
                                    {/* AI Prediction (Dashed Grey) */}
                                    <path d="M650,40 C700,10 750,5 800,20" stroke="#525252" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" strokeDasharray="4 4" />
                                    
                                    {/* Confidence Interval Area */}
                                    <path d="M650,40 C700,5 750,0 800,10 L800,30 C750,20 700,25 650,40 Z" fill="#ffffff" fillOpacity="0.05" vectorEffect="non-scaling-stroke" />
                                </svg>
                                
                                {/* Background Grid Lines */}
                                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-full h-px bg-white/5"></div>)}
                                </div>
                            </div>
                            <div className="flex justify-between text-[10px] text-neutral-600 mt-4 px-2 font-mono uppercase tracking-wider">
                                <span>Nov 1</span>
                                <span>Nov 8</span>
                                <span>Nov 15</span>
                                <span>Nov 22</span>
                                <span className="text-white">Today</span>
                                <span className="text-neutral-500">Next 7 Days</span>
                            </div>
                        </div>

                        {/* Bar Chart */}
                        <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-8 flex flex-col shadow-md">
                            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-8">Channel Mix</h3>
                            <div className="flex-1 flex flex-col justify-center gap-6">
                                {[
                                    { label: 'LinkedIn', val: 65, color: 'bg-amber-600' },
                                    { label: 'Google Ads', val: 45, color: 'bg-neutral-600' },
                                    { label: 'Meta', val: 30, color: 'bg-neutral-700' },
                                    { label: 'TikTok', val: 20, color: 'bg-neutral-800' },
                                ].map(ch => (
                                    <div key={ch.label}>
                                        <div className="flex justify-between text-[10px] text-neutral-400 mb-2 uppercase font-bold tracking-wide">
                                            <span>{ch.label}</span>
                                            <span className="font-mono text-white">{ch.val}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                            <div className={`h-full ${ch.color}`} style={{ width: `${ch.val}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Campaigns Table */}
                    <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-8 shadow-md">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Active Campaigns</h3>
                            <input type="text" placeholder="Filter campaigns..." className="bg-white/5 border border-white/10 rounded px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 transition-colors font-mono" />
                        </div>
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="text-neutral-500 border-b border-white/5 text-[10px] uppercase tracking-wider">
                                    <th className="pb-4 font-bold pl-4">Status</th>
                                    <th className="pb-4 font-bold">Campaign Name</th>
                                    <th className="pb-4 font-bold">Platform</th>
                                    <th className="pb-4 font-bold text-right">Daily Budget</th>
                                    <th className="pb-4 font-bold text-right">Conv. Rate</th>
                                    <th className="pb-4 font-bold text-right pr-4">ROAS</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {[
                                    { name: 'Q4 Brand Awareness', platform: 'LinkedIn', status: 'Active', budget: '$5,000', cvr: '2.4%', roas: '3.2x' },
                                    { name: 'Retargeting - Cart Abandon', platform: 'Meta', status: 'Active', budget: '$1,500', cvr: '5.8%', roas: '4.5x' },
                                    { name: 'Search - Competitor Bidding', platform: 'Google', status: 'Learning', budget: '$800', cvr: '3.1%', roas: '2.1x' },
                                    { name: 'Influencer Boost V2', platform: 'TikTok', status: 'Paused', budget: '$2,000', cvr: '1.9%', roas: '1.5x' },
                                    { name: 'Webinar Signups', platform: 'LinkedIn', status: 'Active', budget: '$3,200', cvr: '4.2%', roas: '2.8x' },
                                ].map((row, i) => (
                                    <tr key={i} className="group hover:bg-white/5 transition-colors cursor-pointer">
                                        <td className="py-5 pl-4">
                                            <span className={`inline-block w-2 h-2 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)] ${
                                                row.status === 'Active' ? 'bg-green-500' : 
                                                row.status === 'Learning' ? 'bg-amber-500' : 'bg-neutral-600'
                                            }`}></span>
                                        </td>
                                        <td className="py-5 font-light text-neutral-200 tracking-wide">{row.name}</td>
                                        <td className="py-5">
                                            <span className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[10px] text-neutral-400 font-bold uppercase tracking-wider">{row.platform}</span>
                                        </td>
                                        <td className="py-5 text-right font-mono text-neutral-400">{row.budget}</td>
                                        <td className="py-5 text-right font-mono text-neutral-400">{row.cvr}</td>
                                        <td className="py-5 text-right font-mono text-amber-500 font-bold pr-4">{row.roas}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Analytics App ---
export const AnalyticsApp: React.FC = () => {
    const [selectedDashboard, setSelectedDashboard] = useState('Executive Overview');
    const [chatOpen, setChatOpen] = useState(true);

    return (
        <div className="flex h-full bg-[#050505] text-white font-sans overflow-hidden">
            {/* 1. Sidebar Navigation */}
            <div className="w-60 bg-[#0a0a0a] border-r border-white/10 flex flex-col flex-shrink-0">
                <div className="p-6 border-b border-white/10">
                    <h2 className="text-xs font-bold text-white uppercase tracking-[0.2em] flex items-center gap-3">
                        <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                        BI Studio
                    </h2>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="mb-8">
                        <div className="px-2 text-[10px] font-bold text-neutral-600 uppercase tracking-widest mb-3">Dashboards</div>
                        {['Executive Overview', 'Sales Pipeline', 'Web Traffic & SEO', 'Product Usage'].map(dash => (
                            <button 
                                key={dash}
                                onClick={() => setSelectedDashboard(dash)}
                                className={`w-full text-left px-3 py-2.5 text-sm rounded-lg mb-1 transition-all font-medium ${
                                    selectedDashboard === dash ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-neutral-400 hover:bg-white/5 hover:text-neutral-200'
                                }`}
                            >
                                {dash}
                            </button>
                        ))}
                    </div>

                    <div className="mb-6">
                        <div className="px-2 text-[10px] font-bold text-neutral-600 uppercase tracking-widest mb-3">Data Sources</div>
                        {['Postgres (Prod)', 'Google Analytics 4', 'Snowflake', 'Stripe'].map(source => (
                            <div key={source} className="flex items-center gap-3 px-3 py-2 text-sm text-neutral-400 hover:text-white cursor-pointer hover:bg-white/5 rounded-lg transition-colors">
                                <div className={`w-1.5 h-1.5 rounded-full ${source.includes('Prod') ? 'bg-green-500' : 'bg-neutral-600'}`}></div>
                                {source}
                            </div>
                        ))}
                        <button className="w-full mt-4 border border-dashed border-white/20 text-neutral-500 hover:text-white hover:border-white/40 rounded-lg py-2.5 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                            + Connect Source
                        </button>
                    </div>
                </div>
            </div>

            {/* 2. Main Canvas */}
            <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#050505] relative">
                {/* Toolbar */}
                <div className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-[#0a0a0a]/90 backdrop-blur-md">
                    <div>
                        <h1 className="text-xl font-light text-white flex items-center gap-3 tracking-tight">
                            {selectedDashboard} 
                            <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-neutral-400 border border-white/5 uppercase tracking-wider font-bold">Q4 2023</span>
                        </h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => setChatOpen(!chatOpen)}
                            className={`px-5 py-2 rounded-lg text-xs font-bold border transition-all flex items-center gap-2 uppercase tracking-wide ${chatOpen ? 'bg-amber-600 text-black border-amber-500' : 'bg-white/5 text-neutral-300 border-white/10 hover:bg-white/10'}`}
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                            Data Copilot
                        </button>
                        <button className="px-5 py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-neutral-200 transition-colors uppercase tracking-wide shadow-[0_0_15px_rgba(255,255,255,0.1)]">Share</button>
                    </div>
                </div>

                {/* Dashboard Grid */}
                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                    {/* KPI Cards */}
                    <div className="grid grid-cols-4 gap-6 mb-10">
                        {[
                            { label: 'Total Revenue', val: '$2.4M', diff: '+12%', color: 'text-amber-500' },
                            { label: 'Active Users', val: '45.2K', diff: '+5.4%', color: 'text-white' },
                            { label: 'Avg. Session', val: '4m 12s', diff: '-1.2%', color: 'text-neutral-300' },
                            { label: 'Conversion Rate', val: '3.8%', diff: '+0.8%', color: 'text-green-400' }
                        ].map((kpi, i) => (
                            <div key={i} className="bg-[#0a0a0a] p-6 rounded-xl border border-white/5 hover:border-white/15 transition-all shadow-md group">
                                <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold mb-3">{kpi.label}</div>
                                <div className={`text-3xl font-light ${kpi.color} mb-3 tracking-tight`}>{kpi.val}</div>
                                <div className="text-[10px] text-neutral-400 flex items-center gap-2 uppercase font-bold tracking-wide">
                                    <span className={`${kpi.diff.startsWith('+') ? 'text-green-500' : 'text-red-500'} font-mono text-xs`}>{kpi.diff}</span> vs 30d
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Main Charts */}
                    <div className="grid grid-cols-3 gap-6 mb-10 h-96">
                        {/* Revenue Line Chart */}
                        <div className="col-span-2 bg-[#0a0a0a] p-8 rounded-xl border border-white/5 relative flex flex-col shadow-md">
                            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-8">Revenue vs Spend</h3>
                            <div className="flex-1 w-full relative">
                                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#d97706" stopOpacity="0.2" />
                                            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <path d="M0,250 C100,200 200,280 300,150 S500,100 600,50 S800,80 1000,20" fill="url(#grad1)" stroke="none" vectorEffect="non-scaling-stroke"/>
                                    <path d="M0,250 C100,200 200,280 300,150 S500,100 600,50 S800,80 1000,20" stroke="#d97706" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
                                    
                                    <path d="M0,280 C100,260 200,290 300,220 S500,180 600,150 S800,120 1000,100" stroke="#525252" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" strokeDasharray="5,5" />
                                </svg>
                                
                                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                                    {[1, 2, 3, 4].map(i => <div key={i} className="w-full h-px bg-white/5"></div>)}
                                </div>
                            </div>
                            <div className="flex justify-between text-[10px] text-neutral-600 mt-6 font-mono uppercase tracking-wider">
                                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                            </div>
                        </div>

                        {/* Conversion Funnel */}
                        <div className="bg-[#0a0a0a] p-8 rounded-xl border border-white/5 flex flex-col shadow-md">
                            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-8">Conversion Funnel</h3>
                            <div className="flex-1 flex flex-col justify-center gap-3">
                                {[
                                    { step: 'Impressions', count: '120k', w: '100%', color: 'bg-neutral-700' },
                                    { step: 'Clicks', count: '45k', w: '75%', color: 'bg-neutral-600' },
                                    { step: 'Signups', count: '12k', w: '50%', color: 'bg-amber-700' },
                                    { step: 'Purchases', count: '3.2k', w: '30%', color: 'bg-amber-600' },
                                    { step: 'Repeat', count: '800', w: '15%', color: 'bg-amber-500' },
                                ].map((step, i) => (
                                    <div key={i} className="relative group cursor-pointer">
                                        <div className={`h-10 rounded-r-md ${step.color} bg-opacity-90 hover:bg-opacity-100 transition-all flex items-center px-4`} style={{ width: step.w }}>
                                            <span className="text-[10px] font-bold text-white uppercase tracking-wide drop-shadow-md">{step.step}</span>
                                        </div>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-neutral-400 group-hover:text-white transition-colors">{step.count}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Row - Tables & Cohorts */}
                    <div className="grid grid-cols-2 gap-6 h-72">
                        <div className="bg-[#0a0a0a] p-8 rounded-xl border border-white/5 overflow-hidden shadow-md">
                            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Top Performing Products</h3>
                            <table className="w-full text-left text-xs">
                                <thead className="text-neutral-500 border-b border-white/5">
                                    <tr>
                                        <th className="pb-3 font-bold uppercase tracking-wider">Product Name</th>
                                        <th className="pb-3 font-bold uppercase tracking-wider">Category</th>
                                        <th className="pb-3 font-bold text-right uppercase tracking-wider">Revenue</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-neutral-300">
                                    {[
                                        { name: 'Enterprise License', cat: 'SaaS', rev: '$124k' },
                                        { name: 'Pro Plan Monthly', cat: 'Subscription', rev: '$85k' },
                                        { name: 'Consulting Pack', cat: 'Service', rev: '$42k' },
                                        { name: 'API Access', cat: 'Add-on', rev: '$18k' },
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-white/5 transition-colors">
                                            <td className="py-4 font-medium text-white">{row.name}</td>
                                            <td className="py-4"><span className="bg-white/5 border border-white/5 px-2 py-1 rounded text-[10px] uppercase tracking-wide text-neutral-400">{row.cat}</span></td>
                                            <td className="py-4 text-right font-mono text-amber-500">{row.rev}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="bg-[#0a0a0a] p-8 rounded-xl border border-white/5 shadow-md">
                             <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">User Retention</h3>
                             <div className="space-y-2">
                                 {[100, 85, 75, 70, 68, 65].map((val, i) => (
                                     <div key={i} className="flex gap-2 items-center">
                                         <div className="w-16 text-[10px] text-neutral-500 font-bold uppercase tracking-wider">W {i+1}</div>
                                         {Array.from({length: 6-i}).map((_, j) => {
                                             const opacity = (val - (j*5)) / 100;
                                             return (
                                                 <div key={j} className="flex-1 h-8 bg-amber-600 rounded-sm hover:ring-1 ring-white/50 transition-all" style={{ opacity: Math.max(0.1, opacity) }}></div>
                                             )
                                         })}
                                     </div>
                                 ))}
                             </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. AI Copilot Side Panel */}
            {chatOpen && (
                <div className="w-80 bg-[#0a0a0a] border-l border-white/10 flex flex-col flex-shrink-0 animate-slideUp">
                    <div className="p-6 border-b border-white/10 flex items-center gap-3 bg-[#080808]">
                        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]"></div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">Data Copilot</span>
                    </div>
                    <div className="flex-1 p-6 overflow-y-auto space-y-6">
                        <div className="flex gap-4">
                            <div className="w-6 h-6 rounded bg-amber-600 flex items-center justify-center text-[9px] font-bold text-black shadow-lg flex-shrink-0">AI</div>
                            <div className="bg-white/5 p-4 rounded-xl rounded-tl-none text-xs text-neutral-300 leading-relaxed border border-white/5">
                                I've analyzed your Q4 data. Revenue is trending up 12%, but churn in the 'Starter' cohort has increased. Would you like to see a breakdown?
                            </div>
                        </div>
                        <div className="flex gap-4 flex-row-reverse">
                            <div className="w-6 h-6 rounded bg-neutral-700 flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0">You</div>
                            <div className="bg-amber-500/10 p-4 rounded-xl rounded-tr-none text-xs text-white leading-relaxed border border-amber-500/20">
                                Show me churn by region for last month.
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-6 h-6 rounded bg-amber-600 flex items-center justify-center text-[9px] font-bold text-black shadow-lg flex-shrink-0">AI</div>
                            <div className="bg-white/5 p-4 rounded-xl rounded-tl-none text-xs text-neutral-300 leading-relaxed border border-white/5">
                                <div className="mb-3 text-neutral-400 uppercase tracking-wide font-bold text-[10px]">Churn Analysis</div>
                                <div className="h-24 bg-black/40 rounded border border-white/5 relative overflow-hidden mb-3">
                                    {/* Mock mini chart */}
                                    <div className="absolute bottom-0 left-3 w-4 h-12 bg-red-900/50"></div>
                                    <div className="absolute bottom-0 left-10 w-4 h-8 bg-red-900/50"></div>
                                    <div className="absolute bottom-0 left-17 w-4 h-16 bg-red-500"></div>
                                    <div className="absolute bottom-0 left-24 w-4 h-6 bg-red-900/50"></div>
                                </div>
                                Europe has the highest churn rate at <span className="text-white font-bold">4.2%</span>.
                            </div>
                        </div>
                    </div>
                    <div className="p-4 border-t border-white/10 bg-[#080808]">
                        <div className="relative">
                            <input type="text" placeholder="Ask a question about your data..." className="w-full bg-[#151515] border border-white/10 rounded-lg pl-4 pr-10 py-3.5 text-xs text-white focus:outline-none focus:border-amber-500/50 transition-colors placeholder-neutral-600" />
                            <button className="absolute right-3 top-3 p-1 text-amber-500 hover:text-amber-400 transition-colors">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- PR App ---
export const PRApp: React.FC = () => {
    const [activeProject, setActiveProject] = useState('Series B Announcement');
    const [aiMode, setAiMode] = useState<'draft' | 'analyze' | null>(null);

    return (
        <div className="flex h-full bg-[#050505] text-white font-sans overflow-hidden">
            {/* 1. Project Sidebar */}
            <div className="w-64 bg-[#0a0a0a] border-r border-white/10 flex flex-col flex-shrink-0">
                <div className="p-6 border-b border-white/10">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">PR Campaigns</h2>
                </div>
                <div className="p-4 space-y-1">
                    {['Series B Announcement', 'Sustainability Initiative', 'Crisis Management: Outage', 'CEO Thought Leadership'].map(proj => (
                        <div 
                            key={proj}
                            onClick={() => setActiveProject(proj)}
                            className={`px-4 py-3 rounded-lg cursor-pointer text-sm font-medium transition-all ${
                                activeProject === proj ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            {proj}
                        </div>
                    ))}
                </div>
                
                {/* AI Tools */}
                <div className="mt-auto p-4 border-t border-white/10 bg-[#080808]">
                    <h3 className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest mb-3">AI PR Assistant</h3>
                    <div className="space-y-2">
                        <button onClick={() => setAiMode('draft')} className="w-full text-left px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg flex items-center gap-3 text-xs text-neutral-300 transition-colors border border-transparent hover:border-white/5">
                            <svg className="w-3 h-3 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                            Draft Press Release
                        </button>
                        <button onClick={() => setAiMode('analyze')} className="w-full text-left px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-lg flex items-center gap-3 text-xs text-neutral-300 transition-colors border border-transparent hover:border-white/5">
                            <svg className="w-3 h-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                            Analyze Sentiment
                        </button>
                    </div>
                </div>
            </div>

            {/* 2. Main Dashboard */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-[#050505]">
                {/* Header */}
                <div className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-[#0a0a0a]/90 backdrop-blur-md z-10">
                    <div>
                        <h2 className="text-xl font-light text-white tracking-tight">{activeProject}</h2>
                        <div className="flex items-center gap-2 text-[10px] text-neutral-500 uppercase tracking-widest mt-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.8)]"></span> Embargoed until Oct 24
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-6 py-2 bg-white text-black text-xs font-bold rounded-lg shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all flex items-center gap-2 hover:bg-neutral-200 uppercase tracking-wide">
                            Distribute
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                    
                    {/* AI Generation Panel (Overlay) */}
                    {aiMode && (
                        <div className="mb-10 bg-gradient-to-r from-neutral-900 to-[#0a0a0a] border border-amber-500/30 rounded-xl p-8 relative animate-slideUp shadow-2xl">
                            <button onClick={() => setAiMode(null)} className="absolute top-6 right-6 text-neutral-500 hover:text-white transition-colors"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
                            <h3 className="text-xs font-bold text-amber-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                {aiMode === 'draft' ? 'AI Press Release Writer' : 'Sentiment Analysis'}
                            </h3>
                            
                            {aiMode === 'draft' ? (
                                <div className="space-y-6">
                                    <div className="bg-black/40 p-6 rounded-xl border border-white/5 text-sm text-neutral-300 font-mono leading-relaxed shadow-inner">
                                        <span className="text-amber-600 font-bold">FOR IMMEDIATE RELEASE</span><br/><br/>
                                        <span className="text-white font-bold text-lg">MarketingOS Raises $50M Series B to Revolutionize Strategic Operations</span><br/><br/>
                                        SAN FRANCISCO, CA — MarketingOS, the leading AI-powered strategy platform, today announced the closing of a $50 million Series B funding round led by...
                                        <span className="animate-pulse ml-1 text-amber-500">|</span>
                                    </div>
                                    <div className="flex gap-3">
                                        <button className="bg-amber-600 hover:bg-amber-500 text-black px-6 py-2.5 rounded-lg text-xs font-bold transition-colors uppercase tracking-wide">Generate Full Draft</button>
                                        <button className="bg-white/5 hover:bg-white/10 text-neutral-300 px-6 py-2.5 rounded-lg text-xs font-bold transition-colors uppercase tracking-wide border border-white/5">Change Tone</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-3 gap-6">
                                    <div className="bg-black/40 p-6 rounded-xl border border-white/5 text-center">
                                        <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2">Overall Sentiment</div>
                                        <div className="text-3xl font-light text-green-400">Positive (84%)</div>
                                    </div>
                                    <div className="bg-black/40 p-6 rounded-xl border border-white/5 text-center">
                                        <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2">Risk Score</div>
                                        <div className="text-3xl font-light text-blue-400">Low</div>
                                    </div>
                                    <div className="bg-black/40 p-6 rounded-xl border border-white/5 text-center">
                                        <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2">Key Emotion</div>
                                        <div className="text-3xl font-light text-white">Excitement</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Media Monitoring Charts */}
                    <div className="grid grid-cols-3 gap-6 mb-10 h-80">
                        <div className="col-span-2 bg-[#0a0a0a] rounded-xl border border-white/5 p-8 flex flex-col relative overflow-hidden shadow-md">
                            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-6">Media Mentions & Sentiment</h3>
                            <div className="flex-1 flex items-end gap-1.5 relative z-10 px-2">
                                {/* Stacked Bar Simulation */}
                                {Array.from({length: 24}).map((_, i) => {
                                    const h = 20 + Math.random() * 60;
                                    const pos = Math.random() * 0.8; 
                                    return (
                                        <div key={i} className="flex-1 flex flex-col justify-end gap-0.5 h-full group hover:opacity-100 opacity-80 transition-opacity">
                                            <div style={{ height: `${h * pos}%` }} className="w-full bg-green-500/60 rounded-sm"></div>
                                            <div style={{ height: `${h * (1-pos)}%` }} className="w-full bg-neutral-700/60 rounded-sm"></div>
                                        </div>
                                    )
                                })}
                            </div>
                            <div className="flex items-center gap-6 mt-6 justify-center">
                                <div className="flex items-center gap-2 text-[10px] text-neutral-400 uppercase font-bold tracking-wider"><div className="w-2 h-2 rounded-full bg-green-500"></div> Positive</div>
                                <div className="flex items-center gap-2 text-[10px] text-neutral-400 uppercase font-bold tracking-wider"><div className="w-2 h-2 rounded-full bg-neutral-600"></div> Neutral</div>
                            </div>
                        </div>

                        <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-8 flex flex-col shadow-md">
                            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-6">Share of Voice</h3>
                            <div className="flex-1 relative flex items-center justify-center">
                                <div className="w-40 h-40 rounded-full border-[12px] border-amber-600 border-r-transparent border-b-neutral-800 rotate-45 shadow-[0_0_30px_rgba(217,70,239,0.1)]"></div>
                                <div className="absolute text-center">
                                    <div className="text-4xl font-light text-white">42%</div>
                                    <div className="text-[9px] text-neutral-500 uppercase tracking-widest mt-1 font-bold">Market Leader</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Relationship Manager / Outreach */}
                    <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-8 shadow-md">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Media Outreach</h3>
                            <button className="text-xs bg-white/5 hover:bg-white/10 px-4 py-2 rounded text-neutral-300 transition-colors border border-white/5 font-bold uppercase tracking-wide">Import CSV</button>
                        </div>
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="text-neutral-500 border-b border-white/5 text-[10px] uppercase tracking-wider">
                                    <th className="pb-4 font-bold pl-4">Journalist</th>
                                    <th className="pb-4 font-bold">Outlet</th>
                                    <th className="pb-4 font-bold">Status</th>
                                    <th className="pb-4 font-bold">Last Contact</th>
                                    <th className="pb-4 font-bold text-right pr-4">AI Suggestion</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {[
                                    { name: 'Sarah Jenkins', outlet: 'TechCrunch', status: 'Engaged', last: '2d ago', ai: 'Follow up on exclusive' },
                                    { name: 'Mike Ross', outlet: 'Forbes', status: 'Unopened', last: '5d ago', ai: 'Send new angle' },
                                    { name: 'Elena Fisher', outlet: 'Wired', status: 'Replied', last: '1h ago', ai: 'Schedule interview' },
                                    { name: 'David Kim', outlet: 'The Verge', status: 'Bounced', last: '1w ago', ai: 'Update contact info' },
                                ].map((row, i) => (
                                    <tr key={i} className="group hover:bg-white/5 transition-colors cursor-pointer">
                                        <td className="py-5 pl-4 font-medium text-neutral-200">{row.name}</td>
                                        <td className="py-5 text-neutral-400">{row.outlet}</td>
                                        <td className="py-5">
                                            <span className={`px-2 py-1 rounded bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-wider ${
                                                row.status === 'Engaged' || row.status === 'Replied' ? 'text-green-400 bg-green-500/10' : 'text-neutral-500'
                                            }`}>{row.status}</span>
                                        </td>
                                        <td className="py-5 font-mono text-neutral-500 text-xs">{row.last}</td>
                                        <td className="py-5 text-right pr-4">
                                            <span className="text-[10px] text-amber-500 bg-amber-500/10 px-3 py-1 rounded border border-amber-500/20 font-bold uppercase tracking-wide">{row.ai}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Project Management App ---
// --- Project Management App ---
export const ProjectApp: React.FC = () => {
    const [activeProject, setActiveProject] = useState('Q4 Marketing Push');

    const columns = [
        { name: 'To Do', color: 'border-neutral-700' },
        { name: 'In Progress', color: 'border-blue-600' },
        { name: 'Review', color: 'border-amber-600' },
        { name: 'Done', color: 'border-green-600' }
    ];
    
    const tasks = [
        { id: 1, title: 'Finalize Q4 Budget', col: 'To Do', tag: 'Finance', aiTag: 'High Priority' },
        { id: 2, title: 'Approve Ad Creatives', col: 'In Progress', tag: 'Creative', aiTag: 'On Track' },
        { id: 3, title: 'Update Brand Guidelines', col: 'Review', tag: 'Brand', aiTag: 'Bottleneck', risk: true },
        { id: 4, title: 'Client Onboarding', col: 'Done', tag: 'Ops', aiTag: 'Completed early' },
        { id: 5, title: 'Weekly Report', col: 'To Do', tag: 'Analytics', aiTag: 'Auto-generated' },
    ];

    return (
         <div className="flex h-full bg-[#050505] text-white font-sans overflow-hidden">
             {/* 1. Sidebar */}
             <div className="w-64 bg-[#0a0a0a] border-r border-white/10 flex flex-col flex-shrink-0">
                <div className="p-6 border-b border-white/10">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">Active Projects</h2>
                </div>
                <div className="p-4 space-y-1">
                    {['Q4 Marketing Push', 'Website Revamp v2', 'Annual Report 2024', 'Community Growth'].map(proj => (
                        <div 
                            key={proj}
                            onClick={() => setActiveProject(proj)}
                            className={`px-4 py-3 rounded-lg cursor-pointer text-sm font-medium transition-all ${
                                activeProject === proj ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            {proj}
                        </div>
                    ))}
                </div>

                {/* AI Project Assistant Sidebar */}
                <div className="mt-auto p-4 border-t border-white/10 bg-[#080808]">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]"></div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">AI Project Manager</span>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="bg-[#151515] p-3 rounded-lg border border-white/5">
                            <div className="text-[10px] text-neutral-500 uppercase font-bold mb-1">Schedule Optimization</div>
                            <p className="text-xs text-neutral-300 leading-snug">Detected conflict in Creative Review. Suggest moving to <span className="text-white font-bold">Tue 2pm</span> to increase attendance by 40%.</p>
                            <button className="mt-2 w-full py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] text-neutral-300 rounded transition-colors uppercase font-bold">Auto-Reschedule</button>
                        </div>

                        <div className="bg-[#151515] p-3 rounded-lg border border-white/5">
                            <div className="text-[10px] text-neutral-500 uppercase font-bold mb-1">Risk Alert</div>
                            <p className="text-xs text-neutral-300 leading-snug"><span className="text-red-400 font-bold">Brand Guidelines</span> task is blocking 3 dependencies. ETA slippage: +2 days.</p>
                        </div>
                    </div>
                </div>
             </div>

             {/* 2. Main Board */}
             <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#050505]">
                 {/* Header */}
                 <div className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-[#0a0a0a]/90 backdrop-blur-md">
                    <div>
                        <h2 className="text-xl font-light tracking-tight text-white">{activeProject}</h2>
                        <div className="flex items-center gap-4 mt-1">
                            <div className="flex items-center gap-2 text-[10px] text-neutral-500 uppercase tracking-widest">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> On Track
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-neutral-500 uppercase tracking-widest border-l border-white/10 pl-4">
                                AI Confidence: <span className="text-white font-bold">92%</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-5 py-2 bg-white/5 hover:bg-white/10 text-neutral-300 text-xs font-bold uppercase tracking-wider rounded border border-white/10 transition-colors flex items-center gap-2">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            AI Forecast
                        </button>
                        <button className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-black text-xs font-bold uppercase tracking-wider rounded transition-colors shadow-[0_0_15px_rgba(245,158,11,0.2)]">+ New Task</button>
                    </div>
                 </div>

                 {/* Kanban Canvas */}
                 <div className="flex-1 overflow-x-auto p-8 custom-scrollbar">
                     <div className="flex gap-8 h-full min-w-[1000px]">
                         {columns.map(col => (
                             <div key={col.name} className="flex-1 bg-[#0a0a0a] rounded-xl border border-white/5 flex flex-col shadow-md">
                                 <div className={`p-5 border-t-2 ${col.color} bg-white/5 rounded-t-xl flex justify-between items-center`}>
                                     <h3 className="text-xs font-bold text-neutral-300 uppercase tracking-[0.2em]">{col.name}</h3>
                                     <span className="text-[10px] text-neutral-500 font-mono bg-black/50 px-2 py-0.5 rounded-full">{tasks.filter(t => t.col === col.name).length}</span>
                                 </div>
                                 <div className="flex-1 p-4 space-y-4 overflow-y-auto custom-scrollbar">
                                     {tasks.filter(t => t.col === col.name).map(task => (
                                         <div key={task.id} className="bg-[#151515] p-5 rounded-lg border border-white/5 shadow-lg hover:border-white/20 cursor-grab active:cursor-grabbing transition-all hover:-translate-y-1 hover:shadow-2xl group relative overflow-hidden">
                                             {task.risk && <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-bl-lg shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>}
                                             
                                             <div className="flex justify-between items-start mb-3">
                                                 <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold group-hover:text-amber-500 transition-colors">{task.tag}</div>
                                                 {task.aiTag && (
                                                     <div className={`text-[9px] px-1.5 py-0.5 rounded border ${
                                                         task.risk ? 'bg-red-500/10 text-red-400 border-red-500/20' : 
                                                         'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                                                     } flex items-center gap-1`}>
                                                         <svg className="w-2 h-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                                         {task.aiTag}
                                                     </div>
                                                 )}
                                             </div>
                                             
                                             <p className="text-sm font-light text-neutral-200 leading-snug mb-4">{task.title}</p>
                                             
                                             <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-2">
                                                 <div className="text-[10px] text-neutral-600 font-mono">Due Oct 24</div>
                                                 <div className="flex -space-x-2">
                                                     <div className="w-6 h-6 rounded-full bg-neutral-800 border border-[#151515] flex items-center justify-center text-[8px] text-neutral-500">JP</div>
                                                     {task.risk && <div className="w-6 h-6 rounded-full bg-red-900/50 border border-[#151515] flex items-center justify-center text-[8px] text-red-200">!</div>}
                                                 </div>
                                             </div>
                                         </div>
                                     ))}
                                 </div>
                             </div>
                         ))}
                     </div>
                 </div>
             </div>
         </div>
    );
};