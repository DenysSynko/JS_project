import React from 'react';

export default function Footer({ darkMode }) {
  return (
    <footer className={`py-6 px-6 border-t text-xs transition-colors duration-300 print:hidden ${
      darkMode ? 'bg-[#1e222b] border-[#414754]' : 'bg-white border-[#c1c6d6]'
    }`}>
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-2.5">
        <div className="flex flex-wrap justify-center gap-5 text-xs font-medium text-gray-500 dark:text-gray-400">
          <a href="mailto:info@resumeinside.com" className="flex items-center gap-1.5 hover:text-[#005bbf] dark:hover:text-[#1a73e8] transition-colors">
            <span className="material-symbols-outlined text-sm text-[#005bbf]">mail</span> info@resumeinside.com
          </a>
          <a href="tel:+380441234567" className="flex items-center gap-1.5 hover:text-[#005bbf] dark:hover:text-[#1a73e8] transition-colors">
            <span className="material-symbols-outlined text-sm text-[#005bbf]">call</span> +380 44 545 3613
          </a>
        </div>
        <div className={`text-[10px] text-center ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
          © 2026 Synko Denys
        </div>
      </div>
    </footer>
  );
}