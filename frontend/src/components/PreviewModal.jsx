import React from 'react';
import ResumeTemplate from './ResumeTemplate';

export default function PreviewModal({ selectedResume, setSelectedResume, darkMode }) {
  if (!selectedResume) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 print:hidden">
      <div className={`rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] flex flex-col justify-between shadow-xl ${darkMode ? 'bg-[#1e222b]' : 'bg-white'}`}>
        <div className={`flex justify-between items-center mb-4 border-b pb-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className="font-bold text-lg">Перегляд резюме перед експортом</h3>
          <button onClick={() => setSelectedResume(null)} className="text-gray-500 hover:text-black dark:hover:text-white">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className={`overflow-y-auto flex-grow p-2 rounded-xl max-h-[60vh] ${darkMode ? 'bg-[#13141c]' : 'bg-gray-100'}`}>
          <ResumeTemplate data={selectedResume} isDark={darkMode} />
        </div>
        <div className={`flex justify-end gap-3 mt-4 pt-2 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <button 
            onClick={() => setSelectedResume(null)} 
            className={`border px-4 py-2 rounded-lg text-sm transition-colors ${
              darkMode ? 'border-[#414754] hover:bg-[#2d3038] text-[#eff0fa]' : 'border-[#c1c6d6] hover:bg-gray-50 text-gray-600'
            }`}>Закрити</button>
        </div>
      </div>
    </div>
  );
}