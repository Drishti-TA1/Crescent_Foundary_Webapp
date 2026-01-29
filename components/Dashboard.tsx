
import React from 'react';
import { Department, Module } from '../types';

interface DashboardProps {
  department: Department;
  onSelectModule: (mod: Module) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ department, onSelectModule }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {department.modules.map((mod, index) => (
        <div 
          key={mod.id}
          className="group relative bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer overflow-hidden"
          onClick={() => onSelectModule(mod)}
        >
          {/* Accent decoration */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-50 rounded-full group-hover:bg-orange-100 transition-colors duration-300"></div>
          
          <div className="relative z-10">
            <div className="mb-4 flex justify-between items-start">
              <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full uppercase tracking-wider">
                Module {index + 1}
              </span>
              <span className="text-slate-400 text-xs flex items-center gap-1">
                <i className="far fa-clock"></i> {mod.duration}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-700 transition-colors">
              {mod.title}
            </h3>
            
            <p className="text-slate-500 text-sm line-clamp-2 mb-6">
              Dive deep into the core strategies and practical frameworks used by top professionals in {department.name}.
            </p>

            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <img key={i} src={`https://picsum.photos/32/32?random=${i}`} className="w-8 h-8 rounded-full border-2 border-white" alt="user" />
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">+12</div>
              </div>
              
              <button className="flex items-center gap-2 text-blue-600 font-bold text-sm group-hover:translate-x-1 transition-transform">
                Start Module <i className="fas fa-arrow-right text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      ))}
      
      {/* Empty State placeholder if needed */}
      {department.modules.length < 5 && (
        <div className="border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-8 text-center bg-slate-50/50">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
            <i className="fas fa-lock"></i>
          </div>
          <h4 className="font-bold text-slate-400">Upcoming Modules</h4>
          <p className="text-xs text-slate-400 mt-1">Unlock more by finishing current ones</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
