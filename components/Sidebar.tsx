
import React from 'react';
import { Department } from '../types';

interface SidebarProps {
  departments: Department[];
  activeDeptId: string;
  onSelectDept: (dept: Department) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ departments, activeDeptId, onSelectDept }) => {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-blue-900 text-white p-6 z-20 shadow-xl">
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-orange-500 w-10 h-10 rounded-lg flex items-center justify-center text-white shadow-lg">
          <i className="fas fa-industry text-xl"></i>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight text-orange-400 leading-none">CRESCENT</span>
          <span className="text-xl font-extrabold tracking-tighter text-white leading-tight">FOUNDRY</span>
        </div>
      </div>

      <nav className="space-y-2">
        <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-4 ml-2">Departments</p>
        {departments.map((dept) => (
          <button
            key={dept.id}
            onClick={() => onSelectDept(dept)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeDeptId === dept.id 
                ? 'bg-blue-800 text-white shadow-inner' 
                : 'text-blue-300 hover:bg-blue-800/50 hover:text-white'
            }`}
          >
            <i className={`fas ${dept.icon} text-lg ${activeDeptId === dept.id ? 'text-orange-400' : 'text-blue-500 group-hover:text-orange-400'}`}></i>
            <span className="font-medium text-sm">{dept.name}</span>
            {activeDeptId === dept.id && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]"></div>}
          </button>
        ))}
      </nav>

      <div className="absolute bottom-10 left-6 right-6">
        <div className="bg-blue-800/50 p-4 rounded-2xl border border-blue-700/50">
          <p className="text-xs text-blue-300 mb-2">Learning Progress</p>
          <div className="w-full bg-blue-900 h-2 rounded-full mb-2 overflow-hidden">
            <div className="bg-orange-500 h-full rounded-full w-[65%]"></div>
          </div>
          <p className="text-xs font-bold text-white">Academy Status</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
