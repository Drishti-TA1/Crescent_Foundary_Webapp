
import React, { useState, useEffect } from 'react';
import { DEPARTMENTS } from './constants';
import { Department, Module, ViewState } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ModuleView from './components/ModuleView';

const App: React.FC = () => {
  const [currentDept, setCurrentDept] = useState<Department>(DEPARTMENTS[0]);
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [view, setView] = useState<ViewState>('dashboard');

  const handleSelectDept = (dept: Department) => {
    setCurrentDept(dept);
    setActiveModule(null);
    setView('dashboard');
  };

  const handleSelectModule = (mod: Module) => {
    setActiveModule(mod);
    setView('module');
  };

  const handleBackToDashboard = () => {
    setView('dashboard');
    setActiveModule(null);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Sidebar - Persistent */}
      <Sidebar 
        departments={DEPARTMENTS} 
        activeDeptId={currentDept.id} 
        onSelectDept={handleSelectDept} 
      />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8 transition-all duration-300">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">
              {view === 'dashboard' ? currentDept.name : activeModule?.title}
            </h1>
            <p className="text-slate-500 mt-1">
              {view === 'dashboard' ? 'Select a module to begin your learning journey.' : 'Complete all steps to earn your badge.'}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2">
              <i className="fas fa-bolt"></i> 4,200 XP
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              JS
            </div>
          </div>
        </header>

        {view === 'dashboard' ? (
          <Dashboard 
            department={currentDept} 
            onSelectModule={handleSelectModule} 
          />
        ) : (
          activeModule && (
            <ModuleView 
              module={activeModule} 
              onBack={handleBackToDashboard} 
            />
          )
        )}
      </main>
    </div>
  );
};

export default App;
