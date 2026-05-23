import React from 'react';

export default function Dashboard({ 
  darkMode, searchQuery, setSearchQuery, fileInputRef, handleJsonImport, 
  resetForm, setPage, isLoading, filteredResumes, exportToJSON, startEditResume, 
  deleteResume, openPrintWindow 
}) {
  return (
    <div className="w-full max-w-5xl self-start mt-6 print:hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Панель керування</h1>
          <p className={`text-sm ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>Список створених резюме користувача</p>
        </div>
        <div className="flex flex-wrap w-full md:w-auto gap-3">
          <input type="text" placeholder="Пошук за назвою або ПІБ..." className={`px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#005bbf] w-full md:w-64 ${
            darkMode ? 'bg-[#1e222b] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'
          }`} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          
          <input type="file" accept=".json" ref={fileInputRef} className="hidden" onChange={handleJsonImport} />
          <button onClick={() => fileInputRef.current.click()} className={`border hover:opacity-90 px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all shadow-sm ${
            darkMode ? 'border-[#414754] bg-[#1e222b] text-[#eff0fa]' : 'border-[#c1c6d6] bg-white text-gray-700'
          }`}>
            <span className="material-symbols-outlined text-base">upload_file</span> Імпорт JSON
          </button>

          <button onClick={() => { resetForm(); setPage('create'); }} className={`text-white px-5 py-2.5 rounded-lg font-medium hover:opacity-90 transition-all flex items-center gap-2 shadow-sm whitespace-nowrap ${
            darkMode ? 'bg-[#1a73e8]' : 'bg-[#005bbf]'
          }`}>
            <span className="material-symbols-outlined">add</span> Додати
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {[1, 2, 3].map(i => (
            <div key={i} className={`animate-pulse border p-5 rounded-xl h-40 flex flex-col justify-between shadow-sm ${
              darkMode ? 'bg-[#1e222b] border-[#414754]' : 'bg-white border-[#c1c6d6]'
            }`}>
              <div className="space-y-3">
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredResumes.length === 0 ? (
        <div className={`text-center py-16 border border-dashed rounded-2xl w-full ${
          darkMode ? 'bg-[#1e222b] border-[#414754] text-[#c1c6d6]' : 'bg-white border-[#c1c6d6] text-[#5b5f64]'
        }`}>
          <span className="material-symbols-outlined text-5xl mb-2">post_add</span>
          <p>Записів не знайдено.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {filteredResumes.map((r) => (
            <div key={r.id} className={`border rounded-xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-all ${
              darkMode ? 'bg-[#1e222b] border-[#414754]' : 'bg-white border-[#c1c6d6]'
            }`}>
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className={`font-bold text-base truncate max-w-[140px] ${darkMode ? 'text-[#1a73e8]' : 'text-[#005bbf]'}`}>{r.title}</h3>
                  <div className="flex gap-2 items-center">
                    <button onClick={() => exportToJSON(r)} className="text-gray-400 hover:text-[#005bbf] transition-colors">
                      <span className="material-symbols-outlined text-xl">download</span>
                    </button>
                    <button onClick={() => startEditResume(r)} className="text-gray-400 hover:text-green-600 transition-colors">
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                    <button onClick={() => deleteResume(r.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </button>
                  </div>
                </div>
                <p className="font-semibold text-sm mb-1">{r.fullName}</p>
                <p className={`text-xs mb-3 truncate ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>{r.email}</p>
                
                {r.summary && (
                  <div className={`p-3 border rounded-lg ${darkMode ? 'bg-[#13141c] border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
                    <p className={`text-[11px] line-clamp-3 leading-relaxed text-justify ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>
                      {r.summary}
                    </p>
                  </div>
                )}
              </div>
              
              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <button onClick={() => openPrintWindow(r)} className={`hover:opacity-80 px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1 transition-all ${
                  darkMode ? 'bg-[#2d3038] text-[#1a73e8]' : 'bg-[#ecedf7] text-[#005bbf]'
                }`}>
                  <span className="material-symbols-outlined text-sm">print</span> Друк / PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}