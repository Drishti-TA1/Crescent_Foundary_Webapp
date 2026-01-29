
import React, { useState, useEffect, useRef } from 'react';
import { Module } from '../types';
import { assistant } from '../services/geminiService';

interface ModuleViewProps {
  module: Module;
  onBack: () => void;
}

type Step = 'infographic' | 'pre-quiz' | 'content' | 'post-quiz' | 'handbook';

const ModuleView: React.FC<ModuleViewProps> = ({ module, onBack }) => {
  const [activeStep, setActiveStep] = useState<Step>('infographic');
  const [contentType, setContentType] = useState<'video' | 'ppt'>('video');
  const [completedSteps, setCompletedSteps] = useState<Set<Step>>(new Set());
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [isPptFullscreen, setIsPptFullscreen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Dummy PPT Slides
  const pptSlides = [
    { id: 1, url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800', title: 'Executive Summary' },
    { id: 2, url: 'https://images.unsplash.com/photo-1551288049-bbda38a5f9a2?auto=format&fit=crop&q=80&w=800', title: 'Market Analysis' },
    { id: 3, url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800', title: 'Strategic Roadmap' },
    { id: 4, url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800', title: 'Implementation Plan' },
    { id: 5, url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800', title: 'Q&A' },
  ];

  const steps: { id: Step, label: string, icon: string }[] = [
    { id: 'infographic', label: 'Process View', icon: 'fa-sitemap' },
    { id: 'pre-quiz', label: 'Knowledge Check', icon: 'fa-vial' },
    { id: 'content', label: 'Deep Dive', icon: 'fa-play-circle' },
    { id: 'post-quiz', label: 'Final Assessment', icon: 'fa-check-double' },
    { id: 'handbook', label: 'Handbook', icon: 'fa-book-open' },
  ];

  const handleStepClick = (step: Step) => {
    setActiveStep(step);
    const stepIdx = steps.findIndex(s => s.id === step);
    const newCompleted = new Set(completedSteps);
    for (let i = 0; i < stepIdx; i++) {
      newCompleted.add(steps[i].id);
    }
    setCompletedSteps(newCompleted);
  };

  const fetchSummary = async () => {
    if (aiSummary) return;
    setIsLoadingSummary(true);
    const summary = await assistant.summarizeHandbook(module.handbookContent);
    setAiSummary(summary);
    setIsLoadingSummary(false);
  };

  useEffect(() => {
    if (activeStep === 'handbook') {
      fetchSummary();
    }
  }, [activeStep]);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);

    const response = await assistant.askQuestion(userMsg, module.handbookContent);
    setChatMessages(prev => [...prev, { role: 'ai', text: response }]);
  };

  const togglePptFullscreen = () => {
    setIsPptFullscreen(!isPptFullscreen);
  };

  return (
    <div className="max-w-6xl mx-auto pb-20">
      {/* Breadcrumbs & Navigation */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-slate-500 hover:text-blue-600 font-medium transition-colors"
      >
        <i className="fas fa-arrow-left text-sm"></i> Back to Dashboard
      </button>

      <div className="flex flex-wrap items-center gap-4 mb-10 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
        {steps.map((step) => (
          <button
            key={step.id}
            onClick={() => handleStepClick(step.id)}
            className={`flex-1 flex items-center justify-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium text-sm min-w-[140px] ${activeStep === step.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                : completedSteps.has(step.id)
                  ? 'bg-green-50 text-green-700'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
          >
            <i className={`fas ${completedSteps.has(step.id) && activeStep !== step.id ? 'fa-check-circle' : step.icon}`}></i>
            <span className="hidden sm:inline">{step.label}</span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden min-h-[500px] flex flex-col">

            {/* Infographic View */}
            {activeStep === 'infographic' && (
              <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
                <div className="w-full max-w-2xl mb-8 relative group">
                  <div className="absolute inset-0 bg-blue-600/5 rounded-3xl -rotate-1 scale-105 group-hover:rotate-0 transition-transform duration-500"></div>
                  <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                    <img
                      src={`https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200`}
                      alt="Process Flow Diagram"
                      className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-6">
                      <div className="text-white text-left">
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-600 px-2 py-0.5 rounded-md mb-2 inline-block">Visual Guide</span>
                        <h4 className="text-lg font-bold">Comprehensive Process Flow</h4>
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Core Methodology</h3>
                <p className="text-slate-500 max-w-md mx-auto">{module.infographicDescription}</p>
                <button
                  onClick={() => handleStepClick('pre-quiz')}
                  className="mt-10 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-orange-200 transition-all transform hover:-translate-y-1 flex items-center gap-2"
                >
                  Confirm & Continue <i className="fas fa-chevron-right text-xs"></i>
                </button>
              </div>
            )}

            {/* Quizzes */}
            {(activeStep === 'pre-quiz' || activeStep === 'post-quiz') && (
              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">
                    {activeStep === 'pre-quiz' ? 'Baseline Assessment' : 'Knowledge Validation'}
                  </h3>
                  <p className="text-slate-500 text-sm">Answer the questions below to test your understanding.</p>
                </div>

                {(activeStep === 'pre-quiz' ? module.preQuiz : module.postQuiz).map((q, idx) => (
                  <div key={q.id} className="mb-8 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <p className="font-semibold text-slate-800 mb-4">{idx + 1}. {q.text}</p>
                    <div className="space-y-3">
                      {q.options.map((opt, oIdx) => (
                        <button key={oIdx} className="w-full text-left p-4 rounded-xl border border-white bg-white hover:border-blue-400 hover:bg-blue-50 transition-all flex items-center gap-3 group">
                          <div className="w-6 h-6 rounded-full border-2 border-slate-200 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:border-blue-400 group-hover:text-blue-500">{String.fromCharCode(65 + oIdx)}</div>
                          <span className="text-sm font-medium text-slate-600 group-hover:text-blue-700">{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="mt-auto pt-6 flex justify-end">
                  <button
                    onClick={() => handleStepClick(activeStep === 'pre-quiz' ? 'content' : 'handbook')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-bold"
                  >
                    Submit Answers
                  </button>
                </div>
              </div>
            )}

            {/* Main Content (Video/PPT Choice) */}
            {activeStep === 'content' && (
              <div className="p-0 flex-1 flex flex-col relative h-full">
                <div className="bg-slate-900 aspect-video flex-1 flex items-center justify-center relative overflow-hidden">
                  {contentType === 'video' ? (
                    <video controls className="w-full h-full">
                      <source src={module.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <div className="w-full h-full relative group">
                      {/* PPT Viewer Section */}
                      <div className="absolute inset-0 overflow-y-auto bg-slate-800 p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent">
                        {pptSlides.map((slide) => (
                          <div key={slide.id} className="w-full max-w-3xl mx-auto shadow-2xl relative">
                            <img
                              src={slide.url}
                              alt={slide.title}
                              className="w-full h-auto rounded-lg"
                            />
                            <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-[10px] backdrop-blur-sm">
                              Slide {slide.id} / {pptSlides.length}
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      {/* Fullscreen Toggle Button */}
                      <button
                        onClick={togglePptFullscreen}
                        className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/30 backdrop-blur-md text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all border border-white/20"
                        title="Toggle Fullscreen"
                      >
                        <i className="fas fa-expand"></i>
                      </button>
                    </div>
                  )}
                </div>
                
                {/* Fullscreen PPT Overlay */}
                {isPptFullscreen && contentType === 'ppt' && (
                  <div className="fixed inset-0 z-[100] bg-slate-900/95 flex flex-col backdrop-blur-sm p-4 md:p-10">
                    <div className="flex justify-between items-center mb-6 text-white">
                      <div className="flex items-center gap-3">
                        <i className="fas fa-file-powerpoint text-orange-500 text-2xl"></i>
                        <div>
                          <h4 className="font-bold text-xl">{module.title}</h4>
                          <p className="text-xs text-slate-400">Interactive Slideshow</p>
                        </div>
                      </div>
                      <button
                        onClick={togglePptFullscreen}
                        className="w-12 h-12 rounded-full bg-white/10 hover:bg-red-500/80 transition-all flex items-center justify-center text-xl border border-white/20"
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto space-y-10 pb-20 scroll-smooth px-2">
                      {pptSlides.map((slide) => (
                        <div key={slide.id} className="w-full max-w-5xl mx-auto shadow-2xl rounded-2xl overflow-hidden border border-white/10">
                          <img
                            src={slide.url}
                            alt={slide.title}
                            className="w-full h-auto"
                          />
                          <div className="bg-slate-800/80 p-4 border-t border-white/5 backdrop-blur-md flex justify-between items-center text-white">
                            <span className="font-semibold text-sm">{slide.title}</span>
                            <span className="text-xs text-slate-400">Page {slide.id}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-8 flex items-center justify-between bg-slate-50 border-t border-slate-100">
                  <div>
                    <h4 className="font-bold text-slate-800">Choose your preferred format</h4>
                    <p className="text-xs text-slate-500">Switch between visual video and detailed deck</p>
                  </div>
                  <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
                    <button
                      onClick={() => { setContentType('video'); setIsPptFullscreen(false); }}
                      className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${contentType === 'video' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <i className="fas fa-play text-xs"></i> Video
                    </button>
                    <button
                      onClick={() => setContentType('ppt')}
                      className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${contentType === 'ppt' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <i className="fas fa-clone text-xs"></i> Slides
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Handbook View */}
            {activeStep === 'handbook' && (
              <div className="p-8 flex-1 flex flex-col max-h-[700px] overflow-y-auto">
                <div className="prose max-w-none">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 shadow-inner">
                      <i className="fas fa-book text-xl"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 m-0">Process Handbook</h3>
                  </div>

                  <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 text-slate-700 leading-relaxed shadow-inner">
                    <p className="whitespace-pre-wrap">{module.handbookContent}</p>
                    <p className="mt-6">This document is designed to serve as a single source of truth for all operational procedures within the module. Review these materials regularly to maintain peak performance.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* AI Assistant Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 flex flex-col h-[600px] sticky top-8">
            <div className="p-6 bg-blue-600 rounded-t-[2rem] text-white flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white border-2 border-white/20">
                <i className="fas fa-robot"></i>
              </div>
              <div>
                <h4 className="font-bold leading-tight">Gemini Assistant</h4>
                <p className="text-[10px] text-blue-200 uppercase font-bold tracking-widest">Smart Study Buddy</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-[10px] font-bold">Online</span>
              </div>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-4" ref={scrollRef}>
              <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
                <h5 className="text-[10px] font-bold text-orange-600 uppercase mb-2">Module TL;DR (AI Generated)</h5>
                {isLoadingSummary ? (
                  <div className="flex gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                ) : (
                  <div className="text-xs text-orange-800 leading-relaxed italic">
                    {aiSummary || "Select 'Handbook' to generate a summary."}
                  </div>
                )}
              </div>

              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-xs ${msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none shadow-md'
                      : 'bg-slate-100 text-slate-700 rounded-bl-none border border-slate-200'
                    }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 rounded-b-[2rem]">
              <div className="relative">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about this module..."
                  className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-blue-500 outline-none shadow-inner"
                />
                <button
                  onClick={handleSendMessage}
                  className="absolute right-2 top-1.5 w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg"
                >
                  <i className="fas fa-paper-plane text-xs"></i>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-6 rounded-[2rem] text-white shadow-xl shadow-blue-900/20">
            <h5 className="font-bold text-sm mb-3">Your Progress</h5>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-blue-300">Module Completion</span>
              <span className="font-bold">{(completedSteps.size / steps.length * 100).toFixed(0)}%</span>
            </div>
            <div className="w-full h-2 bg-blue-950 rounded-full overflow-hidden">
              <div
                className="bg-orange-500 h-full rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(249,115,22,0.4)]"
                style={{ width: `${(completedSteps.size / steps.length * 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleView;
