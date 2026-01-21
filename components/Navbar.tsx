
import React from 'react';

interface NavbarProps {
  onNavigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div 
          onClick={() => onNavigate('home')}
          className="cursor-pointer flex items-center space-x-3 group"
        >
          <div className="w-12 h-12 rounded-full bg-[#3a5a2d] flex items-center justify-center overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
            {/* Using the provided logo structure as a styled representation or image */}
            <img 
              src="https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web/house/materialsymbolsoutlined_24px.svg" 
              className="w-6 h-6 invert brightness-200" 
              alt="Logo Icon"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tighter text-stone-800 leading-none">KHAATMA-E-GHURBAT</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#3a5a2d] font-semibold">Artisanal Excellence</span>
          </div>
        </div>
        
        <div className="hidden md:flex space-x-10 text-xs font-semibold text-stone-500 uppercase tracking-[0.2em]">
          <button onClick={() => onNavigate('catalog')} className="hover:text-[#3a5a2d] transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#3a5a2d] hover:after:w-full after:transition-all">Shop</button>
          <button onClick={() => onNavigate('stylist')} className="hover:text-[#3a5a2d] transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#3a5a2d] hover:after:w-full after:transition-all">AI Stylist</button>
          <button onClick={() => onNavigate('about')} className="hover:text-[#3a5a2d] transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#3a5a2d] hover:after:w-full after:transition-all">Our Story</button>
        </div>

        <div className="flex items-center space-x-2">
          <button className="p-2 text-stone-600 hover:text-[#3a5a2d] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <button className="p-2 text-stone-600 hover:text-[#3a5a2d] transition-colors relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span className="absolute top-1 right-1 h-4 w-4 bg-[#3a5a2d] text-white text-[9px] flex items-center justify-center rounded-full font-bold">0</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
