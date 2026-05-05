
import React from 'react';

const VideoStudio: React.FC<{ lang?: 'en' | 'ar' }> = ({ lang = 'en' }) => {
    const metaHeroImage = "https://lifehacker.com/imagery/articles/01JXN6G5PCFQQNJNM4214CCC2K/hero-image.fill.size_1248x702.v1749843503.png";
    const grokHeroImage = "https://framerusercontent.com/images/V6Wv6z9f6D5Yv7G5v5Z7v5Z7v5Z.jpg"; // Representative futuristic image
    const metaUrl = "https://www.meta.ai/";
    const grokUrl = "https://grok.com/imagine";

    return (
        <main className={`w-full flex flex-col gap-6 pt-4 pb-12 animate-in fade-in duration-700 min-h-[70vh] ${lang === 'ar' ? 'text-right' : 'text-left'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {/* Header Section */}
            <div className={`flex justify-between items-center mb-2 ${lang === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tight uppercase">
                        {lang === 'en' ? 'Video & Motion Studio' : 'استوديو الفيديو والحركة'}
                    </h2>
                    <p className="text-sm text-white/50 mt-1">
                        {lang === 'en' 
                            ? 'Experience the future of video creation with integrated world-class AI models.' 
                            : 'اختبر مستقبل إنشاء الفيديو مع نماذج ذكاء اصطناعي عالمية متكاملة.'}
                    </p>
                </div>
            </div>

            {/* Studio Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {/* Meta AI Studio */}
                <div className="relative group">
                    <a 
                        href={metaUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block glass-card rounded-[2.5rem] overflow-hidden border border-white/10 relative bg-black/40 aspect-video shadow-2xl transition-all hover:border-blue-500/50 hover:shadow-blue-500/10 group"
                    >
                        <img 
                            src={metaHeroImage} 
                            alt="Meta AI Video Generation" 
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity duration-500"
                        />

                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 group-hover:bg-black/10 transition-all duration-500">
                            <div className="w-20 h-20 rounded-full bg-blue-600/20 backdrop-blur-xl border border-blue-500/30 flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform duration-500">
                                <svg className={`h-10 w-10 text-white fill-current ${lang === 'ar' ? '-translate-x-1 rotate-180' : 'translate-x-1'}`} viewBox="0 0 20 20">
                                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-black text-white uppercase tracking-[0.4em] drop-shadow-2xl">
                                {lang === 'en' ? 'Meta AI Video' : 'فيديو ميتا AI'}
                            </h3>
                            <p className="text-white/60 text-xs mt-2 font-bold group-hover:text-white transition-colors">
                                {lang === 'en' ? 'Direct access to Movie Gen Technology' : 'وصول مباشر لتقنية Movie Gen'}
                            </p>
                        </div>

                        <div className={`absolute top-6 ${lang === 'ar' ? 'right-6' : 'left-6'} px-4 py-2 bg-blue-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg`}>
                            {lang === 'en' ? 'Studio Pro' : 'ستوديو برو'}
                        </div>
                    </a>
                    <div className="absolute -inset-4 bg-blue-500/5 blur-3xl rounded-[3rem] -z-10 group-hover:bg-blue-500/10 transition-all"></div>
                </div>

                {/* Grok AI Studio */}
                <div className="relative group">
                    <a 
                        href={grokUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block glass-card rounded-[2.5rem] overflow-hidden border border-white/10 relative bg-black/40 aspect-video shadow-2xl transition-all hover:border-purple-500/50 hover:shadow-purple-500/10 group"
                    >
                        <img 
                            src={grokHeroImage} 
                            alt="Grok AI Video Generation" 
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity duration-500"
                        />

                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 group-hover:bg-black/10 transition-all duration-500">
                            <div className="w-20 h-20 rounded-full bg-purple-600/20 backdrop-blur-xl border border-purple-500/30 flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform duration-500">
                                <svg className={`h-10 w-10 text-white fill-current ${lang === 'ar' ? '-translate-x-1 rotate-180' : 'translate-x-1'}`} viewBox="0 0 20 20">
                                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-black text-white uppercase tracking-[0.4em] drop-shadow-2xl">
                                {lang === 'en' ? 'Grok Imagine' : 'جروك إيماجن'}
                            </h3>
                            <p className="text-white/60 text-xs mt-2 font-bold group-hover:text-white transition-colors">
                                {lang === 'en' ? "Access Grok's Visual Extension" : 'وصول للامتداد البصري لجروك'}
                            </p>
                        </div>

                        <div className={`absolute top-6 ${lang === 'ar' ? 'right-6' : 'left-6'} px-4 py-2 bg-purple-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg`}>
                            {lang === 'en' ? 'New Frontier' : 'آفاق جديدة'}
                        </div>
                    </a>
                    <div className="absolute -inset-4 bg-purple-500/5 blur-3xl rounded-[3rem] -z-10 group-hover:bg-purple-500/10 transition-all"></div>
                </div>
            </div>
            
            {/* Features Info Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                <div className="glass-card p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                    <h4 className="text-xs font-bold text-blue-400 uppercase mb-2">
                        {lang === 'en' ? 'Dual Model Access' : 'وصول لنموذجين'}
                    </h4>
                    <p className="text-sm text-white/50">
                        {lang === 'en' 
                            ? 'Choose between Meta and Grok for different styles of motion and cinematic quality.' 
                            : 'اختر بين ميتا وجروك لأنماط حركة وجودة سينمائية مختلفة.'}
                    </p>
                </div>
                <div className="glass-card p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                    <h4 className="text-xs font-bold text-purple-400 uppercase mb-2">
                        {lang === 'en' ? 'Instant Rendering' : 'رندر فوري'}
                    </h4>
                    <p className="text-sm text-white/50">
                        {lang === 'en' 
                            ? 'Cloud-based processing allows you to generate videos in minutes, not hours.' 
                            : 'المعالجة السحابية تتيح لك إنشاء فيديوهات في دقائق وليس ساعات.'}
                    </p>
                </div>
                <div className="glass-card p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase mb-2">
                        {lang === 'en' ? 'Infinite Creative Scope' : 'نطاق إبداعي لا نهائي'}
                    </h4>
                    <p className="text-sm text-white/50">
                        {lang === 'en' 
                            ? 'From realistic physics to surreal art, your prompts drive the entire production.' 
                            : 'من الفيزياء الواقعية إلى الفن السريالي، أوامرك تقود الإنتاج بالكامل.'}
                    </p>
                </div>
            </div>
        </main>
    );
};

export default VideoStudio;
