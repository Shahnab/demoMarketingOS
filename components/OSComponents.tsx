import React, { useRef, useState, useEffect } from 'react';
import { Workspace } from '../types';

// --- Types ---
interface WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  isActive: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  initialPos?: { x: number; y: number };
  initialSize?: { width: number; height: number };
  zIndex?: number;
}

// --- Window Component ---
export const OSWindow: React.FC<WindowProps> = ({
  id,
  title,
  children,
  isActive,
  isMinimized,
  isMaximized,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  initialPos = { x: 50, y: 50 },
  initialSize = { width: 600, height: 400 },
  zIndex = 10
}) => {
  const [pos, setPos] = useState(initialPos);
  const [size, setSize] = useState(initialSize);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef<number | null>(null);
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMaximized) return;
    if (windowRef.current && (e.target as HTMLElement).closest('.window-title-bar')) {
      setIsDragging(true);
      dragOffsetRef.current = {
        x: e.clientX - pos.x,
        y: e.clientY - pos.y
      };
      onFocus();
    }
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      setIsResizing(true);
      onFocus();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        animationFrameRef.current = requestAnimationFrame(() => {
          setPos({
            x: e.clientX - dragOffsetRef.current.x,
            y: e.clientY - dragOffsetRef.current.y
          });
        });
      }
      if (isResizing) {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        animationFrameRef.current = requestAnimationFrame(() => {
          const newWidth = Math.max(600, e.clientX - pos.x);
          const newHeight = Math.max(400, e.clientY - pos.y);
          setSize({
              width: newWidth,
              height: newHeight
          });
        });
      }
    };
    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isDragging, isResizing, pos.x, pos.y]);

  if (isMinimized) return null;

  const activeShadow = 'shadow-[0_0_50px_rgba(0,0,0,0.8)] ring-1 ring-white/10';
  const inactiveShadow = 'shadow-[0_20px_50px_rgba(0,0,0,0.6)] opacity-90 grayscale-[0.3]';

  const windowStyles: React.CSSProperties = isMaximized 
    ? {
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        zIndex: zIndex,
        borderRadius: 0, 
        backgroundColor: '#050505' 
      }
    : {
        left: pos.x,
        top: pos.y,
        width: size.width,
        height: size.height,
        backgroundColor: 'rgba(10, 10, 10, 0.85)', 
        zIndex: zIndex
      };

  const containerClasses = isMaximized
    ? `fixed flex flex-col overflow-hidden border-none backdrop-blur-3xl`
    : `absolute flex flex-col rounded-xl overflow-hidden border border-white/10 backdrop-blur-2xl ${
        isActive ? activeShadow : inactiveShadow
      }`;

  return (
    <div
      ref={windowRef}
      className={containerClasses}
      style={windowStyles}
      onMouseDown={onFocus}
    >
      {/* Title Bar */}
      <div 
        className={`window-title-bar h-10 flex items-center justify-between px-4 select-none bg-white/5 border-b border-white/5 ${isMaximized ? 'cursor-default' : 'cursor-move'}`}
        onMouseDown={handleMouseDown}
        onDoubleClick={onMaximize} 
      >
        <div className="flex items-center gap-2 group/controls">
            <div onClick={(e) => { e.stopPropagation(); onClose(); }} className="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56]/80 cursor-pointer"></div>
            <div onClick={(e) => { e.stopPropagation(); onMinimize(); }} className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:bg-[#ffbd2e]/80 cursor-pointer"></div>
            <div onClick={(e) => { e.stopPropagation(); onMaximize(); }} className="w-3 h-3 rounded-full bg-[#27c93f] hover:bg-[#27c93f]/80 cursor-pointer"></div>
        </div>
        
        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest pointer-events-none flex items-center gap-2">
           {isActive && <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>}
           {title}
        </span>
        
        <div className="w-10"></div> 
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative text-neutral-200 bg-transparent">
        {children}
      </div>

      {/* Resize Handle */}
      {!isMaximized && (
          <div 
            className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize flex items-end justify-end p-0.5 z-50 group"
            onMouseDown={handleResizeMouseDown}
          >
              <svg viewBox="0 0 10 10" className="w-2.5 h-2.5 text-white/20 group-hover:text-amber-500 transition-colors">
                  <path d="M10 10 L10 2 L2 10 Z" fill="currentColor" />
              </svg>
          </div>
      )}
    </div>
  );
};

// --- Desktop Icon Component ---
interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

export const DesktopIcon: React.FC<IconProps> = ({ label, icon, onClick, className, ...props }) => {
  return (
    <div 
      className={`flex flex-col items-center gap-2 w-24 p-2 rounded-xl hover:bg-white/5 cursor-pointer group transition-all duration-200 border border-transparent hover:border-white/10 active:scale-95 ${className || ''}`}
      onClick={onClick}
      {...props}
    >
      <div className="w-16 h-16 bg-[#1a1a1a]/80 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-2xl border border-white/10 group-hover:border-amber-500/50 transition-all relative overflow-hidden group-hover:-translate-y-1">
        {/* Constrained width/height to make icon smaller and create negative space */}
        <div className="w-8 h-8 text-neutral-400 group-hover:text-amber-500 transition-colors drop-shadow-lg">{icon}</div>
      </div>
      <span className="text-[11px] font-bold text-neutral-300 group-hover:text-white text-center tracking-wide leading-tight px-1 line-clamp-2 select-none uppercase drop-shadow-md">
        {label}
      </span>
    </div>
  );
};

// --- Taskbar Component ---
interface TaskbarProps {
  openWindows: { id: string; title: string; isMinimized: boolean; isActive: boolean }[];
  onWindowClick: (id: string) => void;
  onStartClick: (e: React.MouseEvent) => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({ openWindows, onWindowClick, onStartClick }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 h-14 px-4 bg-[#0a0a0a]/70 backdrop-blur-2xl border border-white/10 rounded-full flex items-center gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-[9999] hover:bg-[#0a0a0a]/90 transition-all group">
      
      {/* Start Button */}
      <button 
        onClick={onStartClick}
        className="w-10 h-10 rounded-full bg-gradient-to-br from-neutral-800 to-black hover:from-amber-600 hover:to-amber-800 flex items-center justify-center text-white transition-all border border-white/10 shadow-lg group/start"
      >
          <div className="w-4 h-4 bg-white rounded-sm rotate-45 group-hover/start:rotate-90 transition-transform"></div>
      </button>

      <div className="w-px h-6 bg-white/10"></div>

      {/* Dock Items */}
      <div className="flex items-center gap-3">
        {openWindows.map(win => (
          <button
            key={win.id}
            onClick={() => onWindowClick(win.id)}
            className={`group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              win.isActive && !win.isMinimized
                ? 'bg-white/10 border border-white/20 shadow-inner'
                : 'hover:bg-white/5 border border-transparent'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-neutral-500 group-hover:bg-amber-500 transition-colors"></div>
            
            {/* Active Indicator */}
            {!win.isMinimized && (
                <div className="absolute -bottom-1 w-1 h-1 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.8)]"></div>
            )}
            
            <span className="absolute -top-10 px-2 py-1 bg-black text-[10px] font-bold text-white rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-wider">
                {win.title}
            </span>
          </button>
        ))}
      </div>
      
      <div className="w-px h-6 bg-white/10"></div>

      <div className="text-[10px] font-bold text-neutral-400 tabular-nums w-12 text-center group-hover:text-white transition-colors">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );
};

// --- Boot Sequence Component ---
export const BootSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [lines, setLines] = useState<string[]>([]);
    const [bootPhase, setBootPhase] = useState(0); 
    
    useEffect(() => {
        const logoTimer = setTimeout(() => setBootPhase(1), 1200);

        const bootLines = [
            "Initializing MarketingOS Kernel v2.4...",
            "Loading Neural Core Modules...",
            "Decrypting Secure Volume [VAULT]...",
            "Verifying Credentials...",
            "Connecting to Strategy Engine... SUCCESS",
            "Starting Interface..."
        ];

        let delay = 1500;
        const timeouts: ReturnType<typeof setTimeout>[] = [];

        bootLines.forEach((line, index) => {
            delay += Math.random() * 300 + 150; 
            const t = setTimeout(() => {
                setLines(prev => [...prev, line]);
                if (index === bootLines.length - 1) {
                    setTimeout(() => {
                        setBootPhase(2);
                        setTimeout(onComplete, 600);
                    }, 800);
                }
            }, delay);
            timeouts.push(t);
        });

        return () => {
            clearTimeout(logoTimer);
            timeouts.forEach(clearTimeout);
        };
    }, [onComplete]);

    return (
        <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center font-mono bg-black overflow-hidden selection:bg-amber-500/30">
            {/* Tech Network Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center z-0 opacity-60 scale-105 animate-pulse-slow"
                style={{ 
                    backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop")',
                }}
            ></div>
            <div className="absolute inset-0 bg-black/60 z-0"></div>

            <div className={`relative z-10 transition-all duration-1000 flex flex-col items-center transform ${bootPhase > 0 ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
                <div className="w-20 h-20 mb-8 relative">
                     <div className="absolute inset-0 border border-white/10 rounded-full animate-ping opacity-20"></div>
                     <div className="absolute inset-0 border-2 border-t-amber-500/80 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                     <div className="absolute inset-3 bg-white/5 rounded-full backdrop-blur-md border border-white/10 flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.2)]">
                         <div className="w-6 h-6 bg-white rotate-45 rounded-sm shadow-lg"></div>
                     </div>
                </div>
                <h1 className="text-white text-5xl tracking-[0.3em] font-bold mb-4 drop-shadow-2xl">MARKETING<span className="text-amber-500">OS</span></h1>
                <p className="text-neutral-400 text-xs tracking-[0.8em] uppercase font-bold">System Initialization</p>
            </div>

            <div className={`absolute bottom-24 left-0 right-0 z-10 flex flex-col items-center transition-opacity duration-500 ${bootPhase === 1 ? 'opacity-100' : 'opacity-0'}`}>
                <div className="w-full max-w-lg space-y-2 bg-black/60 p-6 rounded-xl border border-white/10 backdrop-blur-md shadow-2xl">
                    {lines.map((line, i) => (
                        <div key={i} className="text-[10px] text-neutral-300 font-mono tracking-wide flex items-center animate-slideUp">
                            <span className="text-amber-500 mr-3">➜</span>
                            {line}
                        </div>
                    ))}
                    <div className="h-3 w-1.5 bg-amber-500 animate-pulse ml-5 mt-2"></div>
                </div>
            </div>
        </div>
    );
};

// --- Lock Screen Component ---
export const LockScreen: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
    return (
        <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center font-mono bg-black overflow-hidden selection:bg-amber-500/30">
            {/* Dark Abstract Liquid Background */}
            <div 
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2500&auto=format&fit=crop")',
                }}
            ></div>
            <div className="absolute inset-0 bg-black/30 z-0 backdrop-blur-sm"></div>

            <div className="relative z-10 flex flex-col items-center animate-fadeIn">
                <div className="w-20 h-20 mb-8 relative">
                     <div className="absolute inset-0 border border-white/10 rounded-full opacity-20"></div>
                     <div className="absolute inset-2 bg-white/5 rounded-full backdrop-blur-md border border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.1)]">
                         <div className="w-6 h-6 bg-white rotate-45 rounded-sm shadow-lg"></div>
                     </div>
                </div>
                
                <h1 className="text-white text-4xl tracking-[0.2em] font-bold mb-4 drop-shadow-2xl">MARKETING<span className="text-amber-500">OS</span></h1>
                <p className="text-red-500 text-xs tracking-[0.4em] uppercase font-bold flex items-center gap-2 mb-12">
                    System Locked
                </p>

                <button 
                    onClick={onUnlock}
                    className="px-10 py-3 bg-black/40 hover:bg-amber-600 border border-white/10 hover:border-amber-500 rounded-full text-white text-[10px] uppercase tracking-[0.2em] font-bold transition-all shadow-lg backdrop-blur-md hover:text-black"
                >
                    Resume Session
                </button>
            </div>
        </div>
    );
};

// --- Workspace Selector Component ---
interface WorkspaceSelectorProps {
    workspaces: Workspace[];
    onSelect: (workspace: Workspace) => void;
}

export const WorkspaceSelector: React.FC<WorkspaceSelectorProps> = ({ workspaces, onSelect }) => {
    return (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black selection:bg-amber-500/30 overflow-hidden">
            {/* Background */}
            <div 
                className="absolute inset-0 bg-cover bg-center z-0 opacity-50 blur-sm"
                style={{ 
                    backgroundImage: 'url("https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop")',
                }}
            ></div>
            <div className="absolute inset-0 bg-black/60 z-0"></div>

            <div className="relative z-10 flex flex-col items-center w-full max-w-6xl px-12">
                <div className="mb-20 text-center animate-fadeInUp">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl rotate-45 flex items-center justify-center mx-auto mb-8 border border-white/10 shadow-[0_0_60px_rgba(245,158,11,0.1)] backdrop-blur-md">
                        <div className="w-8 h-8 bg-white rounded-md shadow-2xl"></div>
                    </div>
                    <h2 className="text-4xl font-light text-white mb-4 tracking-tight">Welcome back, Shahnab.</h2>
                    <p className="text-xs text-neutral-400 uppercase tracking-[0.4em] font-bold">Select Workspace</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                    {workspaces.map((ws) => (
                        <button
                            key={ws.id}
                            onClick={() => ws.status === 'active' && onSelect(ws)}
                            disabled={ws.status !== 'active'}
                            className={`group relative h-80 flex flex-col items-center justify-center bg-black/40 hover:bg-black/60 border border-white/5 hover:border-amber-500/30 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden ${ws.status !== 'active' ? 'opacity-40 grayscale cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                            <div className="mb-8 text-neutral-500 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-500 drop-shadow-2xl relative z-10 w-24 h-24 p-2">
                                {ws.icon}
                            </div>
                            
                            <div className="relative z-10 text-center">
                                <h3 className="text-2xl font-light text-white mb-2 tracking-wide group-hover:text-white transition-colors">{ws.name}</h3>
                                <p className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-bold mb-6">{ws.type}</p>
                                
                                <div className={`inline-block px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.15em] border ${
                                    ws.status === 'active' 
                                    ? 'bg-amber-900/20 text-amber-500 border-amber-500/20' 
                                    : 'bg-neutral-800 text-neutral-500 border-neutral-700'
                                }`}>
                                    {ws.status}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-12 text-[9px] text-neutral-600 uppercase tracking-[0.3em] font-mono font-bold">
                Secure Connection • Encrypted Session
            </div>
        </div>
    );
};