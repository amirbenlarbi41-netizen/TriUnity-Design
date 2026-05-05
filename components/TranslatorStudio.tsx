
import React, { useState } from 'react';
import { TranslatorStudioProject } from '../types';
import { translateWithTarget } from '../services/geminiService';

const TranslationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 11.37 9.198 15.53 5.342 18L3 16.5A15.911 15.911 0 005.676 10H3a11.962 11.962 0 011.66-5" />
    </svg>
);

const SwapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
);

const TranslatorStudio: React.FC<{
    project: TranslatorStudioProject;
    setProject: React.Dispatch<React.SetStateAction<TranslatorStudioProject>>;
    lang?: 'en' | 'ar';
}> = ({ project, setProject, lang = 'en' }) => {

    const onTranslate = async () => {
        if (!project.sourceText.trim()) return;

        setProject(s => ({ ...s, isTranslating: true, error: null }));
        try {
            const translated = await translateWithTarget(project.sourceText, project.sourceLang, project.targetLang);
            setProject(s => ({ 
                ...s, 
                translatedText: translated, 
                isTranslating: false,
                history: [{ source: project.sourceText, translated, from: project.sourceLang, to: project.targetLang }, ...s.history].slice(0, 50)
            }));
        } catch (err) {
            setProject(s => ({ ...s, isTranslating: false, error: lang === 'en' ? 'Translation failed. Please try again.' : 'فشلت الترجمة. يرجى المحاولة مرة أخرى.' }));
        }
    };

    const swapLanguages = () => {
        setProject(s => ({
            ...s,
            sourceLang: s.targetLang,
            targetLang: s.sourceLang,
            sourceText: s.translatedText,
            translatedText: s.sourceText
        }));
    };

    return (
        <main className={`w-full flex flex-col gap-8 pt-4 pb-12 animate-in fade-in duration-700 ${lang === 'ar' ? 'text-right' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="glass-card rounded-[2.5rem] p-8 shadow-2xl border border-white/5">
                <div className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 ${lang === 'ar' ? 'md:flex-row-reverse' : ''}`}>
                    <h2 className={`text-3xl font-black text-white tracking-tighter flex items-center uppercase ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <TranslationIcon /> {lang === 'en' ? 'Professional Translator' : 'المترجم الاحترافي'}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-6 items-start">
                    {/* Source */}
                    <div className="flex flex-col gap-4">
                        <div className={`flex items-center justify-between px-2 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
                                {lang === 'en' ? 'Source Language' : 'لغة المصدر'}
                            </label>
                            <span className="text-xs font-bold text-[var(--color-accent)]">
                                {project.sourceLang === 'en' ? (lang === 'en' ? 'English' : 'الإنجليزية') : (lang === 'en' ? 'Arabic' : 'العربية')}
                            </span>
                        </div>
                        <div className="relative">
                            <textarea
                                value={project.sourceText}
                                onChange={e => setProject(s => ({ ...s, sourceText: e.target.value }))}
                                placeholder={lang === 'en' ? "Enter text to translate..." : "أدخل النص للترجمة..."}
                                className={`w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-lg font-medium text-white focus:border-[var(--color-accent)]/50 focus:ring-0 outline-none resize-none min-h-[250px] suggestions-scrollbar ${lang === 'ar' ? 'text-right' : ''}`}
                                dir={project.sourceLang === 'ar' ? 'rtl' : 'ltr'}
                            />
                            {project.sourceText && (
                                <button 
                                    onClick={() => setProject(s => ({ ...s, sourceText: '' }))}
                                    className={`absolute top-4 ${lang === 'ar' ? 'left-4' : 'right-4'} text-white/20 hover:text-white/40 transition-colors`}
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex md:flex-col justify-center items-center gap-4 py-8 md:py-12">
                        <button 
                            onClick={swapLanguages}
                            className="p-4 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all active:scale-95 shadow-xl"
                            title={lang === 'en' ? "Swap Languages" : "تبديل اللغات"}
                        >
                            <SwapIcon />
                        </button>
                    </div>

                    {/* Target */}
                    <div className="flex flex-col gap-4">
                        <div className={`flex items-center justify-between px-2 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
                                {lang === 'en' ? 'Target Language' : 'اللغة المستهدفة'}
                            </label>
                            <span className="text-xs font-bold text-[var(--color-accent)]">
                                {project.targetLang === 'en' ? (lang === 'en' ? 'English' : 'الإنجليزية') : (lang === 'en' ? 'Arabic' : 'العربية')}
                            </span>
                        </div>
                        <div className="relative">
                            <div
                                className={`w-full bg-black/40 border border-white/5 rounded-2xl p-6 text-lg font-medium text-white min-h-[250px] suggestions-scrollbar overflow-y-auto whitespace-pre-wrap ${!project.translatedText ? 'text-white/20' : ''} ${lang === 'ar' ? 'text-right' : ''}`}
                                dir={project.targetLang === 'ar' ? 'rtl' : 'ltr'}
                            >
                                {project.isTranslating ? (
                                    <div className={`flex items-center gap-3 animate-pulse ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                                        <div className="w-2 h-2 bg-[var(--color-accent)] rounded-full"></div>
                                        <span>{lang === 'en' ? 'Translating...' : 'جاري الترجمة...'}</span>
                                    </div>
                                ) : (
                                    project.translatedText || (lang === 'en' ? 'Translation will appear here...' : 'ستظهر الترجمة هنا...')
                                )}
                            </div>
                            {project.translatedText && (
                                <button 
                                    onClick={() => navigator.clipboard.writeText(project.translatedText)}
                                    className={`absolute bottom-4 ${lang === 'ar' ? 'left-4' : 'right-4'} p-2 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold text-white/60 uppercase transition-all`}
                                >
                                    {lang === 'en' ? 'Copy' : 'نسخ'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-10">
                    <button 
                        onClick={onTranslate} 
                        disabled={project.isTranslating || !project.sourceText.trim()}
                        className="w-full bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] text-white font-black py-5 rounded-2xl shadow-xl shadow-[var(--color-accent)]/20 transition-all active:scale-95 disabled:opacity-30 text-xl uppercase tracking-widest"
                    >
                        {project.isTranslating 
                            ? (lang === 'en' ? 'Processing Accuracy...' : 'جاري المعالجة بدقة...') 
                            : (lang === 'en' ? 'Translate Now' : 'ترجم الآن')}
                    </button>
                </div>
            </div>

            {project.history.length > 0 && (
                <div className="space-y-6">
                    <h3 className={`text-sm font-black text-white/40 uppercase tracking-[0.3em] ${lang === 'ar' ? 'mr-4' : 'ml-4'}`}>
                        {lang === 'en' ? 'Recent Translations' : 'الترجمات الأخيرة'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {project.history.map((item, i) => (
                            <div key={i} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col gap-3 group hover:border-[var(--color-accent)]/20 transition-all">
                                <div className={`flex justify-between items-center text-[10px] font-black text-white/20 uppercase tracking-widest ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                                    <span>{item.from} → {item.to}</span>
                                    <button 
                                        onClick={() => setProject(s => ({ ...s, sourceText: item.source, translatedText: item.translated, sourceLang: item.from as any, targetLang: item.to as any }))}
                                        className="opacity-0 group-hover:opacity-100 text-[var(--color-accent)] transition-opacity"
                                    >
                                        {lang === 'en' ? 'Restore' : 'استعادة'}
                                    </button>
                                </div>
                                <p className="text-sm text-white/80 line-clamp-2" dir={item.from === 'ar' ? 'rtl' : 'ltr'}>{item.source}</p>
                                <div className="h-px bg-white/5"></div>
                                <p className="text-sm text-[var(--color-accent)] font-bold line-clamp-2" dir={item.to === 'ar' ? 'rtl' : 'ltr'}>{item.translated}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {project.error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-[2rem] text-sm text-center font-bold">
                    {project.error}
                </div>
            )}
        </main>
    );
};

export default TranslatorStudio;
