import React, { useState, useEffect, useRef } from 'react';
import { STRATEGY_STEPS } from '../../constants';
import { StrategyStep, Workspace } from '../../types';
import { GeminiService } from '../../services/geminiService';

// --- Types & Mocks ---

interface Project {
    id: string;
    name: string;
    type: string;
    progress: number;
    status: 'Active' | 'Planning' | 'Completed' | 'On Hold';
    lastUpdate: string;
    description: string;
}

const MOCK_PROJECTS: Project[] = [
    { 
        id: 'p1', 
        name: 'Q4 Global Expansion', 
        type: 'Market Strategy', 
        progress: 65, 
        status: 'Active', 
        lastUpdate: '2h ago',
        description: 'Strategic roadmap for entering APAC markets.'
    },
    { 
        id: 'p2', 
        name: 'Brand Refresh 2025', 
        type: 'Brand Identity', 
        progress: 25, 
        status: 'Planning', 
        lastUpdate: '1d ago',
        description: 'Modernizing visual identity and core messaging.' 
    },
    { 
        id: 'p3', 
        name: 'Competitor Deep Dive', 
        type: 'Research', 
        progress: 100, 
        status: 'Completed', 
        lastUpdate: '5d ago',
        description: 'Analysis of top 5 competitors in the SaaS vertical.'
    },
     { 
        id: 'p4', 
        name: 'Product Launch Alpha', 
        type: 'Campaign', 
        progress: 10, 
        status: 'On Hold', 
        lastUpdate: '2w ago',
        description: 'Go-to-market strategy for the new AI feature set.'
    },
];

interface StrategyAppProps {
    currentWorkspace?: Workspace | null;
}

// --- Sub-Components ---

const ProjectDashboard: React.FC<{ 
    workspaceName: string; 
    onSelectProject: (p: Project) => void; 
}> = ({ workspaceName, onSelectProject }) => {
    return (
        <div className="flex-1 flex flex-col bg-[#050505]/90 backdrop-blur-sm p-12 overflow-y-auto font-sans h-full">
             {/* Header */}
             <div className="mb-14 flex items-end justify-between border-b border-white/10 pb-8">
                <div>
                    <div className="flex items-center gap-3 mb-3">
                         <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest border border-white/10 px-3 py-1 rounded-md bg-white/5">Workspace</span>
                         <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">{workspaceName}</span>
                    </div>
                    <h1 className="text-5xl font-light text-white tracking-tight drop-shadow-md">Active Projects</h1>
                </div>
                <button className="px-8 py-3 bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors rounded-lg flex items-center gap-3 shadow-lg hover:shadow-xl hover:scale-105 transform duration-200">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    New Strategy
                </button>
             </div>

             {/* Grid */}
             <div className="grid grid-cols-3 gap-8">
                {MOCK_PROJECTS.map(project => (
                    <div 
                        key={project.id}
                        onClick={() => onSelectProject(project)}
                        className="group bg-[#0a0a0a]/60 border border-white/10 hover:border-white/30 p-8 flex flex-col transition-all duration-300 cursor-pointer hover:-translate-y-2 hover:shadow-2xl relative overflow-hidden rounded-2xl backdrop-blur-md"
                    >
                        {/* Metallic Sheen Effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-700"></div>

                        <div className="flex justify-between items-start mb-6">
                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border border-white/10 bg-white/5 px-3 py-1.5 rounded-md">{project.type}</span>
                            <span className={`w-3 h-3 rounded-full ${
                                project.status === 'Active' ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.6)]' :
                                project.status === 'Completed' ? 'bg-emerald-500' :
                                'bg-neutral-600'
                            }`}></span>
                        </div>
                        
                        <h3 className="text-2xl text-neutral-200 font-medium mb-3 group-hover:text-white transition-colors tracking-wide">{project.name}</h3>
                        <p className="text-sm text-neutral-400 mb-8 leading-relaxed line-clamp-2">{project.description}</p>
                        
                        <div className="mt-auto">
                            <div className="flex justify-between text-xs text-neutral-500 mb-3 uppercase tracking-wide font-bold">
                                <span>Progress</span>
                                <span>{project.progress}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-neutral-400 group-hover:bg-amber-500 transition-colors duration-500" 
                                    style={{ width: `${project.progress}%` }}
                                ></div>
                            </div>
                            <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                                <span className="text-xs text-neutral-600 font-medium">Updated {project.lastUpdate}</span>
                                <span className="text-xs text-neutral-400 group-hover:translate-x-1 transition-transform font-bold uppercase tracking-wider">Open Project →</span>
                            </div>
                        </div>
                    </div>
                ))}
                
                {/* Empty State / Add New Placeholder */}
                 <button className="border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center text-neutral-600 hover:text-neutral-300 hover:border-white/30 transition-all group bg-white/5 hover:bg-white/10 min-h-[300px]">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors shadow-inner border border-white/5">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" /></svg>
                    </div>
                    <span className="text-sm uppercase tracking-[0.2em] font-bold">Create Project</span>
                 </button>
             </div>
        </div>
    );
};

const StrategyWorkflow: React.FC<{ 
    project: Project; 
    onBack: () => void; 
}> = ({ project, onBack }) => {
    const [currentStepId, setCurrentStepId] = useState<number>(1);
    const [steps, setSteps] = useState<StrategyStep[]>(STRATEGY_STEPS);
    const [isGenerating, setIsGenerating] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    const activeStep = steps.find(s => s.id === currentStepId);
  
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
  
    useEffect(() => {
      scrollToBottom();
    }, [currentStepId, isGenerating]);
  
    const handleNext = () => {
      if (currentStepId < steps.length) {
          const newSteps = [...steps];
          if (newSteps[currentStepId - 1].status !== 'completed') {
               newSteps[currentStepId - 1].status = 'completed';
          }
          if (currentStepId < newSteps.length) {
               newSteps[currentStepId].status = 'active';
               setCurrentStepId(curr => curr + 1);
          }
          setSteps(newSteps);
      }
    };
  
    const handleGenerate = async () => {
      if(!activeStep) return;
      setIsGenerating(true);
      await GeminiService.generateAnalysis(activeStep.purpose, activeStep.inputs.join(", "));
      setTimeout(() => {
          setIsGenerating(false);
      }, 1500); 
    };
  
    const renderAIOutput = (content: any) => {
      if (typeof content === 'string') {
          return <p className="text-lg leading-8 text-neutral-200 whitespace-pre-line font-light">{content}</p>;
      }
      if (Array.isArray(content)) {
          return (
              <ul className="space-y-4 mt-4">
                  {content.map((item, i) => (
                      <li key={i} className="flex items-start gap-5 text-lg text-neutral-200 group">
                          <span className="text-amber-500/70 mt-3 text-[10px]">●</span>
                          <span className="flex-1 leading-relaxed font-light">{item}</span>
                      </li>
                  ))}
              </ul>
          );
      }
      if (typeof content === 'object') {
          return (
              <div className="grid grid-cols-1 gap-6 mt-4">
                  {Object.entries(content).map(([key, value]) => (
                      <div key={key} className="bg-white/5 p-6 rounded-xl border-l-4 border-neutral-700 hover:border-amber-500/80 transition-colors backdrop-blur-sm">
                          <div className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3">{key.replace(/_/g, ' ')}</div>
                          <div className="text-lg text-white font-light">
                              {Array.isArray(value) ? (
                                  <div className="flex flex-wrap gap-3">
                                      {value.map((v: string, idx: number) => (
                                          <span key={idx} className="bg-black/40 px-3 py-1.5 rounded-md text-sm border border-white/10 text-neutral-300">{v}</span>
                                      ))}
                                  </div>
                              ) : String(value)}
                          </div>
                      </div>
                  ))}
              </div>
          );
      }
      return null;
    };
  
    return (
      <div className="flex h-full bg-[#050505] text-neutral-200 font-sans overflow-hidden">
        {/* Steps Navigation - Timeline Style */}
        <div className="w-80 flex-shrink-0 bg-[#080808]/90 backdrop-blur-md border-r border-white/10 flex flex-col h-full relative z-10">
          <div className="p-8 border-b border-white/10">
              <div className="flex items-center gap-3 mb-6 cursor-pointer hover:text-white text-neutral-500 transition-colors group" onClick={onBack}>
                 <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                 <span className="text-xs uppercase tracking-widest font-bold">Back to Projects</span>
              </div>
              <h2 className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.3em] mb-2">Process</h2>
              <div className="text-xl font-medium text-white tracking-wide truncate drop-shadow-md">{project.name}</div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar p-0">
              <div className="relative px-8 py-8">
                   {/* Timeline Line */}
                   <div className="absolute left-[3.15rem] top-0 bottom-0 w-px bg-white/10"></div>
  
                  {steps.map((step, index) => (
                      <div 
                          key={step.id}
                          onClick={() => {
                              if (step.status !== 'locked') setCurrentStepId(step.id);
                          }}
                          className={`relative py-6 pl-12 transition-all group ${
                              step.status === 'locked' ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                          }`}
                      >
                          {/* Timeline Dot */}
                          <div className={`absolute left-4 top-7 w-3 h-3 rounded-full z-10 transition-all duration-500 ${
                              step.id === currentStepId
                                  ? 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.6)] scale-150'
                                  : step.status === 'completed'
                                      ? 'bg-neutral-800 border border-neutral-500'
                                      : 'bg-black border border-neutral-700 group-hover:border-neutral-400'
                          }`}></div>
  
                          <div className={`transition-all duration-300 ${step.id === currentStepId ? 'translate-x-2' : ''}`}>
                              <div className={`text-sm font-medium mb-1.5 tracking-wide ${
                                  step.id === currentStepId ? 'text-white' : 'text-neutral-500'
                              }`}>
                                  {step.title}
                              </div>
                              {step.id === currentStepId && (
                                  <div className="text-xs text-neutral-500 leading-snug animate-fadeIn font-light max-w-[95%]">{step.purpose}</div>
                              )}
                          </div>
                      </div>
                  ))}
              </div>
          </div>
        </div>
  
        {/* Active Step Panel */}
        {activeStep ? (
          <div className="flex-1 flex flex-col h-full relative bg-[#050505] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neutral-900/20 via-black to-black">
              {/* Header */}
              <div className="h-32 border-b border-white/10 flex items-center justify-between px-12 bg-white/[0.02] backdrop-blur-sm">
                  <div>
                      <div className="flex items-center gap-4 mb-3">
                          <span className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em]">Phase {String(activeStep.id).padStart(2, '0')}</span>
                          {activeStep.status === 'active' && <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.5)]"></span>}
                      </div>
                      <h1 className="text-4xl font-light text-white tracking-tight drop-shadow-lg">{activeStep.title}</h1>
                  </div>
                  
                  <div className="flex items-center gap-5">
                      <button 
                          onClick={handleGenerate}
                          disabled={isGenerating || activeStep.status === 'completed'}
                          className={`h-12 px-8 text-xs uppercase tracking-[0.15em] font-bold rounded-lg flex items-center gap-4 transition-all shadow-lg ${
                              isGenerating 
                                  ? 'bg-white/5 text-neutral-500 cursor-wait' 
                                  : activeStep.status === 'completed'
                                      ? 'bg-transparent text-neutral-500 border border-white/10 cursor-default'
                                      : 'bg-white text-black hover:bg-neutral-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95'
                          }`}
                      >
                           {isGenerating ? (
                               <>
                                  <span className="w-4 h-4 border-2 border-neutral-600 border-t-neutral-400 rounded-full animate-spin"></span> Processing
                               </>
                           ) : activeStep.status === 'completed' ? (
                               <>
                                  <span>Step Completed</span>
                               </>
                           ) : (
                               <>
                                  <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                  </svg>
                                  Run MarketingOS
                               </>
                           )}
                      </button>
                      {activeStep.status === 'completed' && activeStep.nextStep !== 'Complete' && (
                          <button 
                              onClick={handleNext}
                              className="h-12 w-12 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 border border-white/10 transition-all hover:text-white"
                          >
                              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
                          </button>
                      )}
                  </div>
              </div>
  
              {/* Content Area */}
              <div className="flex-1 overflow-y-auto p-12 scroll-smooth custom-scrollbar">
                  {/* Inputs Section */}
                  <div className="mb-16">
                      <h3 className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest mb-6 border-b border-white/5 pb-2 inline-block">Analysis Context</h3>
                      <div className="flex flex-wrap gap-3">
                          {activeStep.inputs.map((input, i) => (
                              <div key={i} className="px-4 py-2 rounded-lg bg-white/5 text-xs text-neutral-300 border border-white/10 flex items-center gap-3 uppercase tracking-wide font-medium shadow-sm backdrop-blur-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-neutral-600"></div>
                                  {input}
                              </div>
                          ))}
                      </div>
                  </div>
  
                  {/* AI Output Section */}
                  <div className="relative min-h-[400px] animate-slideUp">
                       <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-5">
                          <h3 className="text-xs font-bold text-amber-600 uppercase tracking-[0.25em] flex items-center gap-3">
                              <span className="w-2 h-2 rounded-sm bg-amber-600"></span>
                              Intelligence Output Protocol
                          </h3>
                      </div>
                          
                      {isGenerating ? (
                          <div className="space-y-10 max-w-2xl py-10">
                               <div className="flex items-center gap-5">
                                  <span className="w-2 h-2 bg-white animate-ping rounded-full"></span>
                                  <span className="text-sm text-neutral-400 font-mono tracking-widest">QUERYING SECURE VAULT...</span>
                               </div>
                               <div className="flex items-center gap-5 opacity-60">
                                  <span className="w-2 h-2 bg-neutral-600 rounded-full"></span>
                                  <span className="text-sm text-neutral-600 font-mono tracking-widest">SYNTHESIZING STRATEGIC SIGNALS...</span>
                               </div>
                          </div>
                      ) : (
                          <div className="animate-fadeIn">
                               <h4 className="text-2xl text-white font-light mb-8 drop-shadow-md">{activeStep.aiOutputTitle}</h4>
                              {renderAIOutput(activeStep.aiOutputContent)}
                          </div>
                      )}
                      <div ref={messagesEndRef} />
                  </div>
              </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-neutral-700 flex-col gap-8 bg-[#050505]">
               <div className="w-40 h-40 rounded-full border border-white/5 flex items-center justify-center animate-pulse-slow">
                   <div className="w-28 h-28 rounded-full bg-[#0a0a0a] flex items-center justify-center shadow-[inset_0_0_20px_rgba(0,0,0,1)] border border-white/5">
                   </div>
               </div>
               <p className="text-xs font-mono uppercase tracking-[0.4em] text-neutral-600">Awaiting Neural Input</p>
          </div>
        )}
      </div>
    );
};

// --- Main App Container ---

export const StrategyApp: React.FC<StrategyAppProps> = ({ currentWorkspace }) => {
    const [view, setView] = useState<'dashboard' | 'workflow'>('dashboard');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const handleSelectProject = (project: Project) => {
        setSelectedProject(project);
        setView('workflow');
    };

    const handleBackToDashboard = () => {
        setView('dashboard');
        setSelectedProject(null);
    };

    return (
        <div className="w-full h-full">
            {view === 'dashboard' ? (
                <ProjectDashboard 
                    workspaceName={currentWorkspace?.name || 'Unknown Workspace'} 
                    onSelectProject={handleSelectProject}
                />
            ) : (
                selectedProject && (
                    <StrategyWorkflow 
                        project={selectedProject} 
                        onBack={handleBackToDashboard}
                    />
                )
            )}
        </div>
    );
};