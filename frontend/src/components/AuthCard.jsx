import React from 'react';

export default function AuthCard({ page, authInput, setAuthInput, submitAuth, setPage, darkMode }) {
  return (
    <div className={`w-full max-w-md border rounded-2xl p-8 shadow-md transition-colors duration-300 print:hidden ${
      darkMode ? 'bg-[#1e222b] border-[#414754]' : 'bg-white border-[#c1c6d6]'
    }`}>
      <h2 className="text-2xl font-bold text-center mb-6">{page === 'login' ? 'Авторизація' : 'Реєстрація у системі'}</h2>
      <form onSubmit={(e) => submitAuth(e, page)} className="space-y-4">
        <div>
          <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>Логін</label>
          <input type="text" required className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005bbf] ${
            darkMode ? 'bg-[#13141c] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'
          }`} value={authInput.username} onChange={e => setAuthInput({...authInput, username: e.target.value})} />
        </div>
        <div>
          <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-[#c1c6d6]' : 'text-[#5b5f64]'}`}>Пароль</label>
          <input type="password" required className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005bbf] ${
            darkMode ? 'bg-[#13141c] border-[#414754] text-white' : 'bg-white border-[#c1c6d6] text-black'
          }`} value={authInput.password} onChange={e => setAuthInput({...authInput, password: e.target.value})} />
        </div>
        <button type="submit" className={`w-full py-2.5 rounded-lg font-medium hover:opacity-90 transition-all shadow-sm text-white ${
          darkMode ? 'bg-[#1a73e8]' : 'bg-[#005bbf]'
        }`}>
          {page === 'login' ? 'Увійти' : 'Зареєструватися'}
        </button>
      </form>
      <p className="text-center text-sm mt-6 text-gray-500">
        {page === 'login' ? 'Немає облікового запису?' : 'Вже зареєстровані?'} {' '}
        <button onClick={() => setPage(page === 'login' ? 'register' : 'login')} className={`hover:underline font-medium ${darkMode ? 'text-[#1a73e8]' : 'text-[#005bbf]'}`}>
          {page === 'login' ? 'Створити аккаунт' : 'Увійти'}
        </button>
      </p>
    </div>
  );
}