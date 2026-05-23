import React from 'react';

export default function ResumeTemplate({ data, isDark }) {
  return (
    <div 
      className={`resume-print-target p-8 shadow-inner h-full flex flex-col justify-between border rounded-xl font-sans transition-colors duration-300 
        print:bg-white print:text-[#191c23] print:border-none print:shadow-none print:p-0 print:h-auto print:opacity-100 ${
        isDark 
          ? 'bg-[#1e222b] text-[#eff0fa]' 
          : 'bg-white text-[#191c23]'
      } ${isDark ? 'border-[#414754]' : 'border-[#c1c6d6]'}`}
    >
      <div>
        <div className={`border-b-2 pb-4 mb-5 print:border-[#005bbf] ${isDark ? 'border-[#1a73e8]' : 'border-[#005bbf]'}`}>
          <h1 className="text-3xl font-extrabold tracking-tight uppercase print:text-[#191c23]">
            {data.fullName || "Ім'я Прізвище"}
          </h1>
          <p className={`font-semibold tracking-wide text-base mt-1 print:text-[#005bbf] ${isDark ? 'text-[#1a73e8]' : 'text-[#005bbf]'}`}>
            {data.title || 'Бажана посада'}
          </p>
        </div>
        
        <div className="space-y-5">
          {data.summary && (
            <div>
              <h3 className={`text-xs font-bold uppercase tracking-wider mb-1.5 print:text-[#005bbf] ${isDark ? 'text-[#1a73e8]' : 'text-[#005bbf]'}`}>
                Про себе
              </h3>
              <p className={`text-xs leading-relaxed whitespace-pre-line text-justify print:text-[#191c23] ${
                isDark ? 'text-[#eff0fa]' : 'text-[#191c23]'
              }`}>
                {data.summary}
              </p>
            </div>
          )}

          {data.skills && (
            <div>
              <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 print:text-[#005bbf] ${isDark ? 'text-[#1a73e8]' : 'text-[#005bbf]'}`}>
                Навички
              </h3>
              <div className="flex flex-wrap gap-1.5 print:gap-1">
                {(data.skills || '').split(',').map((s, idx) => {
                  if (!s.trim()) return null;
                  return (
                    <span 
                      key={idx} 
                      className={`text-[11px] px-2.5 py-1 rounded font-medium border print:bg-gray-100 print:text-[#191c23] ${
                        isDark 
                          ? 'bg-[#2d3038] text-[#eff0fa] border-[#414754]' 
                          : 'bg-[#ecedf7] text-[#191c23] border-[#c1c6d6]/30'
                      }`}
                    >
                      {s.trim()}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {data.experience && (
            <div>
              <h3 className={`text-xs font-bold uppercase tracking-wider mb-1.5 print:text-[#005bbf] ${isDark ? 'text-[#1a73e8]' : 'text-[#005bbf]'}`}>
                Досвід роботи
              </h3>
              <p className={`text-xs leading-relaxed whitespace-pre-line text-justify print:text-[#191c23] ${
                isDark ? 'text-[#eff0fa]' : 'text-[#191c23]'
              }`}>
                {data.experience}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className={`pt-4 border-t grid grid-cols-2 gap-2 mt-6 text-[11px] print:border-[#c1c6d6] print:text-[#191c23] ${
        isDark ? 'border-[#414754] text-[#eff0fa]' : 'border-[#c1c6d6] text-[#191c23]'
      }`}>
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-base text-[#005bbf]">mail</span> 
          <span>{data.email || 'example@email.com'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-base text-[#005bbf]">call</span> 
          <span>{data.phone || '+380...'}</span>
        </div>
      </div>
    </div>
  );
}