import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const BUSINESS_CARD_SRC = '/images/business%20card.png';

const AboutPage: React.FC = () => {
  const { t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative border-t border-zinc-900 py-24 px-6">
        {/* Ambient gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[50%] bg-gradient-to-b from-white/[0.02] to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto">
          <header className="mb-16">
            <p className="text-zinc-600 font-heading text-[10px] uppercase tracking-[0.4em] mb-3">
              {t('aboutPage.label')}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black uppercase italic tracking-tighter text-white">
              {t('aboutPage.title')}
            </h1>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
            {/* Left: copy + stats + quote */}
            <div className="space-y-8">
              <p className="text-zinc-400 text-lg leading-relaxed">
                {t('aboutPage.intro')}
              </p>
              <p className="text-zinc-400 text-lg leading-relaxed">
                {t('aboutPage.p2')}
              </p>

              <p className="text-zinc-500 font-heading text-[10px] uppercase tracking-[0.3em] pt-4">
                {t('aboutPage.valuesTitle')}
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-zinc-800 pt-6">
                <div>
                  <div className="text-4xl font-heading font-black italic text-white">15k+</div>
                  <div className="text-xs uppercase tracking-widest text-zinc-500 mt-2">
                    {t('aboutPage.stat1')}
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-heading font-black italic text-white">4.9/5</div>
                  <div className="text-xs uppercase tracking-widest text-zinc-500 mt-2">
                    {t('aboutPage.stat2')}
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 md:p-8 max-w-[320px] shadow-[20px_20px_60px_rgba(0,0,0,0.5)] border border-zinc-800/50">
                <p className="text-black font-heading font-black italic uppercase tracking-tighter leading-[0.9] text-2xl md:text-3xl text-left">
                  {t('aboutPage.quote')}
                </p>
                <div className="w-8 h-1 bg-black mt-4" />
              </div>
            </div>

            {/* Right: business card */}
            <div className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950/90 to-zinc-900/90 p-6 md:p-8 shadow-[0_0_40px_rgba(0,0,0,0.3)]">
                <p className="text-zinc-500 font-heading text-[10px] uppercase tracking-[0.3em] mb-6">
                  {t('aboutPage.cardHeading')}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="block w-full rounded-lg border border-zinc-800 overflow-hidden hover:border-zinc-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 focus:ring-offset-black text-left"
                  aria-label={t('footer.businessCard')}
                >
                  <img
                    src={BUSINESS_CARD_SRC}
                    alt="F1RST-WASH Berlin business card"
                    className="h-auto w-full max-w-[400px] mx-auto object-contain cursor-zoom-in"
                  />
                </button>
                <p className="text-zinc-500 text-xs mt-4 text-center">
                  {t('aboutPage.tapToZoom')} · <a href={BUSINESS_CARD_SRC} target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-400">{t('footer.viewFullSize')}</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox: full-size card so QR codes are scannable */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t('aboutPage.cardHeading')}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute inset-0 z-10"
            aria-label="Close"
          />
          <div
            className="relative z-20 max-h-[90vh] max-w-[95vw] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
            role="presentation"
          >
            <img
              src={BUSINESS_CARD_SRC}
              alt="F1RST-WASH Berlin business card – full size"
              className="max-h-[90vh] max-w-full w-auto object-contain shadow-2xl rounded-lg"
            />
          </div>
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 z-30 p-2 text-zinc-400 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close"
          >
            <X size={28} />
          </button>
        </div>
      )}
    </main>
  );
};

export default AboutPage;
