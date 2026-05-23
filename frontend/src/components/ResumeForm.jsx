import React from 'react';
import ResumeTemplate from './ResumeTemplate';

export default function ResumeForm({ darkMode, editingId, formValues, setFormValues, saveResume, resetForm, setPage }) {
  return (
    <div className={`w-full max-w-6xl border rounded-2xl p-6 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 self-start mt-4 print:hidden ${
      darkMode ? 'bg-[#1e222b] border-[#414754]' : 'bg-white border-[#c1c6d6]'
    }`}>
      <form onSubmit={saveResume} className="space-y-4 lg:col-span-5">
        <h2 className="text-xl font-bold flex items-center gap-2 border-b pb-2">
          <span className="material-symbols-outlined text-blue-500">edit_note</span> 
          {editingId ? 'Редагування запису' : 'Форма створення'}
        </h2>
        <div>
          <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>Назва картки</label>
          <input type="text" required className={`w-full px-3 py-1.5 border rounded focus:outline-[#005bbf] text-sm ${darkMode ? 'bg-[#13141c] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'}`} value={formValues.title} onChange={e => setFormValues({...formValues, title: e.target.value})} />
        </div>
        <div>
          <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>ПІБ</label>
          <input type="text" required className={`w-full px-3 py-1.5 border rounded focus:outline-[#005bbf] text-sm ${darkMode ? 'bg-[#13141c] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'}`} value={formValues.fullName} onChange={e => setFormValues({...formValues, fullName: e.target.value})} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>Email</label>
            <input type="email" required className={`w-full px-3 py-1.5 border rounded focus:outline-[#005bbf] text-sm ${darkMode ? 'bg-[#13141c] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'}`} value={formValues.email} onChange={e => setFormValues({...formValues, email: e.target.value})} />
          </div>
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>Телефон</label>
            <input type="text" required className={`w-full px-3 py-1.5 border rounded focus:outline-[#005bbf] text-sm ${darkMode ? 'bg-[#13141c] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'}`} value={formValues.phone} onChange={e => setFormValues({...formValues, phone: e.target.value})} placeholder="+380" />
          </div>
        </div>
        <div>
          <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>Про себе</label>
          <textarea rows="3" className={`w-full px-3 py-1.5 border rounded focus:outline-[#005bbf] text-sm ${darkMode ? 'bg-[#13141c] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'}`} value={formValues.summary} onChange={e => setFormValues({...formValues, summary: e.target.value})}></textarea>
        </div>
        <div>
          <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>Навички (через кому)</label>
          <input type="text" className={`w-full px-3 py-1.5 border rounded focus:outline-[#005bbf] text-sm ${darkMode ? 'bg-[#13141c] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'}`} value={formValues.skills} onChange={e => setFormValues({...formValues, skills: e.target.value})} />
        </div>
        <div>
          <label className={`block text-xs font-bold uppercase tracking-wider mb-1 ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>Досвід роботи</label>
          <textarea rows="3" className={`w-full px-3 py-1.5 border rounded focus:outline-[#005bbf] text-sm ${darkMode ? 'bg-[#13141c] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'}`} value={formValues.experience} onChange={e => setFormValues({...formValues, experience: e.target.value})}></textarea>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className={`flex-grow py-2 rounded font-medium hover:opacity-90 transition-all text-sm shadow-sm text-white ${darkMode ? 'bg-[#1a73e8]' : 'bg-[#005bbf]'}`}>
            {editingId ? 'Оновити дані' : 'Зберегти'}
          </button>
          <button type="button" onClick={() => { resetForm(); setPage('dashboard'); }} className={`px-4 py-2 border rounded text-sm ${darkMode ? 'border-[#414754] hover:bg-[#2d3038]' : 'border-[#c1c6d6] hover:bg-gray-100'}`}>Скасувати</button>
        </div>
      </form>

      <div className={`lg:col-span-7 p-4 rounded-xl border ${darkMode ? 'bg-[#13141c] border-gray-800' : 'bg-gray-50 border-gray-200'}`}>
        <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wider">Попередній перегляд бланка А4</p>
        <div className={`h-[560px] overflow-y-auto rounded-xl shadow-sm ${darkMode ? 'bg-[#13141c]' : 'bg-white'}`}>
          <ResumeTemplate data={formValues} isDark={darkMode} />
        </div>
      </div>
    </div>
  );
}