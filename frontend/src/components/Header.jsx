import React from 'react';
import resumeLogo from '../assets/logo_normal.png';

export default function Header({ token, user, darkMode, toggleDarkMode, logout, setPage, resetForm }) {
  return (
    <header className={`px-6 py-4 flex justify-between items-center shadow-sm border-b transition-colors duration-300 print:hidden ${
      darkMode ? 'bg-[#1e222b] border-[#414754]' : 'bg-white border-[#c1c6d6]'
    }`}>
      <div 
        className="flex items-center cursor-pointer" 
        onClick={() => token ? (resetForm(), setPage('dashboard')) : setPage('login')}
      >
        <img 
          src={resumeLogo} 
          alt="ResumeInside Logo" 
          className={`w-[240px] md:w-[280px] h-auto object-contain block transition-all duration-300 ${
            darkMode ? 'invert brightness-200' : ''
          }`} 
        />
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleDarkMode} 
          className={`p-2 rounded-lg border transition-all flex items-center justify-center ${
            darkMode ? 'border-[#414754] hover:bg-[#2d3038] text-[#eff0fa]' : 'border-[#c1c6d6] hover:bg-gray-50 text-gray-600'
          }`}
        >
          <span className="material-symbols-outlined text-xl">
            {darkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        {token && (
          <div className="flex items-center gap-4">
            <span className={`text-sm ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>
              Користувач: <b>{user}</b>
            </span>
            <button onClick={logout} className={`text-sm hover:underline flex items-center gap-1 ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
              <span className="material-symbols-outlined text-sm">logout</span>Вихід
            </button>
          </div>
        )}
      </div>
    </header>
  );
}