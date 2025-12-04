import React, { useState, useRef } from 'react';
import { OSWindow, Taskbar, DesktopIcon, BootSequence, WorkspaceSelector, LockScreen } from './components/OSComponents';
import { VaultApp } from './components/apps/VaultApp';
import { StrategyApp } from './components/apps/StrategyApp';
import { CreativeApp } from './components/apps/CreativeApp';
import { MediaApp, AnalyticsApp, PRApp, ProjectApp } from './components/apps/AgencyApps';
import { AppID, WindowState, AppPhase, Workspace } from './types';

const MOCK_WORKSPACES: Workspace[] = [
    { 
        id: 'ws-1', 
        name: 'Brand 1', 
        type: 'Enterprise', 
        icon: (
            <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ), 
        status: 'active' 
    },
    { 
        id: 'ws-2', 
        name: 'Brand 2', 
        type: 'Growth', 
        icon: (
            <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ), 
        status: 'active' 
    },
    { 
        id: 'ws-3', 
        name: 'Brand 3', 
        type: 'Analytics', 
        icon: (
            <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ), 
        status: 'locked' 
    }
];

interface DesktopItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    appId?: AppID;
    type: 'app' | 'link';
}

const App: React.FC = () => {
  const [phase, setPhase] = useState<AppPhase>(AppPhase.BOOT);
  const [currentWorkspace, setCurrentWorkspace] = useState<Workspace | null>(null);

  const [windows, setWindows] = useState<WindowState[]>([
    {
      id: AppID.VAULT,
      title: 'Vault Secure',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      position: { x: 80, y: 80 },
      size: { width: 1100, height: 700 }
    },
    {
      id: AppID.STRATEGY,
      title: 'MarketingOS',
      isOpen: false, 
      isMinimized: false,
      isMaximized: false,
      zIndex: 11,
      position: { x: 120, y: 50 },
      size: { width: 1100, height: 700 }
    },
    {
      id: AppID.CREATIVE,
      title: 'Creative Studio',
      isOpen: false, 
      isMinimized: false,
      isMaximized: false,
      zIndex: 9,
      position: { x: 150, y: 100 },
      size: { width: 1000, height: 650 }
    },
    {
      id: AppID.MEDIA,
      title: 'Media Buying',
      isOpen: false, 
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      position: { x: 180, y: 120 },
      size: { width: 900, height: 600 }
    },
    {
      id: AppID.ANALYTICS,
      title: 'Analytics Hub',
      isOpen: false, 
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      position: { x: 200, y: 140 },
      size: { width: 900, height: 600 }
    },
    {
      id: AppID.PR,
      title: 'PR & Comms',
      isOpen: false, 
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      position: { x: 220, y: 160 },
      size: { width: 800, height: 550 }
    },
    {
      id: AppID.PROJECT,
      title: 'Project Management',
      isOpen: false, 
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      position: { x: 240, y: 180 },
      size: { width: 1000, height: 600 }
    }
  ]);

  const [activeWindowId, setActiveWindowId] = useState<AppID>(AppID.STRATEGY);
  const [maxZIndex, setMaxZIndex] = useState(11);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [workspaceSwitcherOpen, setWorkspaceSwitcherOpen] = useState(false);

  // Desktop Icons State
  const [desktopIcons, setDesktopIcons] = useState<DesktopItem[]>([
    {
        id: 'strategy',
        label: 'Strategy Engine',
        appId: AppID.STRATEGY,
        type: 'app',
        icon: (
            <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
        )
    },
    {
        id: 'vault',
        label: 'Vault',
        appId: AppID.VAULT,
        type: 'app',
        icon: (
            <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
        )
    },
    {
        id: 'creative',
        label: 'Creative Engine',
        appId: AppID.CREATIVE,
        type: 'app',
        icon: (
            <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
        )
    },
    {
        id: 'media',
        label: 'Media Buying',
        appId: AppID.MEDIA,
        type: 'app',
        icon: (
            <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        id: 'analytics',
        label: 'Analytics Hub',
        appId: AppID.ANALYTICS,
        type: 'app',
        icon: (
            <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
            </svg>
        )
    },
    {
        id: 'pr',
        label: 'PR & Comms',
        appId: AppID.PR,
        type: 'app',
        icon: (
            <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
        )
    },
    {
        id: 'project',
        label: 'Project Management',
        appId: AppID.PROJECT,
        type: 'app',
        icon: (
             <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
        )
    }
  ]);

  const draggedItemRef = useRef<number | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    draggedItemRef.current = index;
    // Set transparent drag image or default
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    const draggedIdx = draggedItemRef.current;
    if (draggedIdx === null || draggedIdx === index) return;

    const newIcons = [...desktopIcons];
    const draggedItem = newIcons[draggedIdx];
    
    // Remove dragged item
    newIcons.splice(draggedIdx, 1);
    // Insert at new position
    newIcons.splice(index, 0, draggedItem);
    
    draggedItemRef.current = index;
    setDesktopIcons(newIcons);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    draggedItemRef.current = null;
  };

  const handleBootComplete = () => {
      setPhase(AppPhase.LOGIN);
  };

  const handleWorkspaceSelect = (workspace: Workspace) => {
      setCurrentWorkspace(workspace);
      // Simulate loading workspace data
      setTimeout(() => {
          setPhase(AppPhase.DESKTOP);
      }, 800);
  };

  const handleOpenWindow = (id: AppID) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        const newZ = maxZIndex + 1;
        setMaxZIndex(newZ);
        setActiveWindowId(id);
        return { ...w, isOpen: true, isMinimized: false, zIndex: newZ };
      }
      return w;
    }));
  };

  const handleCloseWindow = (id: AppID) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: false } : w));
  };

  const handleMinimizeWindow = (id: AppID) => {
     setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
  };

  const handleMaximizeWindow = (id: AppID) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
  };

  const handleFocusWindow = (id: AppID) => {
    if (activeWindowId === id) return;
    const newZ = maxZIndex + 1;
    setMaxZIndex(newZ);
    setActiveWindowId(id);
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: newZ, isMinimized: false } : w));
  };

  const toggleStartMenu = () => setStartMenuOpen(!startMenuOpen);

  const handleSwitchWorkspace = (workspace: Workspace) => {
    if (workspace.status === 'locked') return;
    setCurrentWorkspace(workspace);
    setWorkspaceSwitcherOpen(false);
    // Close all windows when switching workspaces
    setWindows(prev => prev.map(w => ({ ...w, isOpen: false })));
  };

  const handleUnlock = () => {
      setPhase(AppPhase.LOGIN);
  };

  const handleLock = () => {
      setStartMenuOpen(false);
      setPhase(AppPhase.LOCKED);
  };
  
  const handleShutdown = () => {
      setStartMenuOpen(false);
      setPhase(AppPhase.BOOT);
  };

  // --- RENDER PHASES ---

  if (phase === AppPhase.BOOT) {
      return <BootSequence onComplete={handleBootComplete} />;
  }

  if (phase === AppPhase.LOCKED) {
      return <LockScreen onUnlock={handleUnlock} />;
  }

  if (phase === AppPhase.LOGIN) {
      return <WorkspaceSelector workspaces={MOCK_WORKSPACES} onSelect={handleWorkspaceSelect} />;
  }

  return (
    <div 
      className="w-screen h-screen overflow-hidden relative select-none font-sans animate-fadeIn bg-black"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2500&auto=format&fit=crop")', // Dark abstract fluid
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
      onClick={() => { setStartMenuOpen(false); setWorkspaceSwitcherOpen(false); }}
    >
      {/* Light Overlay */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      {/* Workspace Indicator - Top Right */}
      <div 
        className="absolute top-10 right-10 z-0 flex flex-col items-end opacity-90 hover:opacity-100 transition-opacity drop-shadow-xl group cursor-pointer"
        onClick={(e) => { e.stopPropagation(); setWorkspaceSwitcherOpen(!workspaceSwitcherOpen); }}
      >
          <div className="text-[11px] text-neutral-400 uppercase tracking-[0.2em] mb-2 font-bold shadow-black">Active Workspace</div>
          <div className="flex items-center gap-4 bg-[#0a0a0a]/80 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/10 group-hover:border-amber-500/30 transition-colors shadow-2xl">
               <div className="w-6 h-6 text-white">{currentWorkspace?.icon}</div>
               <span className="text-sm font-bold text-white tracking-wide">{currentWorkspace?.name}</span>
               <svg className={`w-4 h-4 text-neutral-400 transition-transform ${workspaceSwitcherOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
               </svg>
          </div>
      </div>

      {/* Workspace Switcher Dropdown */}
      {workspaceSwitcherOpen && (
        <div 
          className="absolute top-32 right-10 z-[1000] w-80 bg-[#0a0a0a]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_40px_100px_rgba(0,0,0,0.9)] p-4 animate-slideUp"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-2 mb-3">
            <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em]">Switch Workspace</h3>
          </div>
          <div className="space-y-2">
            {MOCK_WORKSPACES.map(workspace => (
              <button
                key={workspace.id}
                onClick={() => handleSwitchWorkspace(workspace)}
                disabled={workspace.status === 'locked'}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  workspace.id === currentWorkspace?.id
                    ? 'bg-amber-500/20 border border-amber-500/30 text-white'
                    : workspace.status === 'locked'
                    ? 'bg-white/5 border border-white/5 text-neutral-600 cursor-not-allowed opacity-50'
                    : 'bg-white/5 border border-white/10 text-neutral-300 hover:bg-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  workspace.id === currentWorkspace?.id ? 'bg-amber-500/20 text-amber-500' : 'bg-white/5 text-neutral-400'
                }`}>
                  {workspace.icon}
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm font-bold tracking-wide">{workspace.name}</div>
                  <div className="text-[10px] text-neutral-500 uppercase tracking-wider">{workspace.type}</div>
                </div>
                {workspace.status === 'locked' && (
                  <svg className="w-4 h-4 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                )}
                {workspace.id === currentWorkspace?.id && (
                  <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Desktop Icons Grid (Draggable) */}
      <div className="absolute top-12 left-12 flex flex-col flex-wrap h-[calc(100vh-140px)] content-start gap-6 z-0">
        {desktopIcons.map((icon, index) => (
             <DesktopIcon
                key={icon.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragEnter={(e) => handleDragEnter(e, index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                label={icon.label}
                icon={icon.icon}
                onClick={() => {
                    if (icon.type === 'app' && icon.appId) {
                        handleOpenWindow(icon.appId);
                    }
                }}
            />
        ))}
      </div>

      {/* Windows */}
      {windows.map(win => win.isOpen && (
        <OSWindow
            key={win.id}
            id={win.id}
            title={win.title}
            isActive={activeWindowId === win.id}
            isMinimized={win.isMinimized}
            isMaximized={win.isMaximized}
            onClose={() => handleCloseWindow(win.id)}
            onMinimize={() => handleMinimizeWindow(win.id)}
            onMaximize={() => handleMaximizeWindow(win.id)}
            onFocus={() => handleFocusWindow(win.id)}
            initialPos={win.position}
            initialSize={win.size}
            zIndex={win.zIndex}
        >
            {win.id === AppID.VAULT && <VaultApp />}
            {win.id === AppID.STRATEGY && <StrategyApp currentWorkspace={currentWorkspace} />}
            {win.id === AppID.CREATIVE && <CreativeApp />}
            {win.id === AppID.MEDIA && <MediaApp />}
            {win.id === AppID.ANALYTICS && <AnalyticsApp />}
            {win.id === AppID.PR && <PRApp />}
            {win.id === AppID.PROJECT && <ProjectApp />}
        </OSWindow>
      ))}

      {/* Start Menu - Minimalist Dark Card */}
      {startMenuOpen && (
        <div 
            className="absolute bottom-24 left-1/2 -translate-x-1/2 w-80 bg-[#0a0a0a]/95 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.9)] p-4 z-[10000] overflow-hidden animate-slideUp"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="px-4 py-4 mb-2 flex items-center gap-4 border-b border-white/5">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-black font-bold text-xl shadow-lg">
                    M
                </div>
                <div>
                    <div className="text-lg font-bold text-white tracking-widest uppercase">MarketingOS</div>
                    <div className="text-[11px] text-neutral-500 font-medium">v2.1.0 Premium</div>
                </div>
            </div>
            
            <div className="space-y-2 py-3">
                <button onClick={() => { handleOpenWindow(AppID.STRATEGY); setStartMenuOpen(false); }} className="w-full text-left px-4 py-3 text-base text-neutral-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all flex items-center gap-4 group">
                    <div className="p-2 bg-white/5 rounded-xl group-hover:bg-amber-500/20 group-hover:text-amber-500 transition-colors text-white">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    Strategy Engine
                </button>
                <button onClick={() => { handleOpenWindow(AppID.VAULT); setStartMenuOpen(false); }} className="w-full text-left px-4 py-3 text-base text-neutral-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all flex items-center gap-4 group">
                    <div className="p-2 bg-white/5 rounded-xl group-hover:bg-amber-500/20 group-hover:text-amber-500 transition-colors text-white">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                    </div>
                    The Vault
                </button>
                 <button onClick={() => { handleOpenWindow(AppID.CREATIVE); setStartMenuOpen(false); }} className="w-full text-left px-4 py-3 text-base text-neutral-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all flex items-center gap-4 group">
                    <div className="p-2 bg-white/5 rounded-xl group-hover:bg-amber-500/20 group-hover:text-amber-500 transition-colors text-white">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                    Creative Studio
                </button>
            </div>

            <div className="mt-3 pt-4 border-t border-white/5 flex justify-between items-center px-2">
                 <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-neutral-800 to-black border border-white/10 flex items-center justify-center text-[10px] font-bold text-white">B</div>
                     <span className="text-xs font-bold text-neutral-400">Shahnab</span>
                 </div>
                 
                 <div className="flex gap-2">
                     <button onClick={handleLock} className="p-2 text-neutral-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors" title="Lock Screen">
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                     </button>
                     <button onClick={handleShutdown} className="p-2 text-neutral-500 hover:text-red-400 hover:bg-white/10 rounded-lg transition-colors" title="Shut Down">
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                     </button>
                 </div>
            </div>
        </div>
      )}

      {/* Taskbar */}
      <Taskbar 
        openWindows={windows.filter(w => w.isOpen).map(w => ({ id: w.id, title: w.title, isMinimized: w.isMinimized, isActive: activeWindowId === w.id }))}
        onWindowClick={(id) => {
            const win = windows.find(w => w.id === id);
            if(win?.isMinimized || activeWindowId !== id) {
                handleFocusWindow(id as AppID);
            } else {
                handleMinimizeWindow(id as AppID);
            }
        }}
        onStartClick={(e) => { e.stopPropagation(); toggleStartMenu(); }}
      />
    </div>
  );
};

export default App;