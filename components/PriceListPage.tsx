import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Calendar, Maximize2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const PRICE_LIST_SRC = '/images/price%20list2.png';

const PriceListPage: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [lineReady, setLineReady] = useState(false);

  useEffect(() => {
    const t1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => setReveal(true));
    });
    const t2 = setTimeout(() => setLineReady(true), 400);
    return () => {
      cancelAnimationFrame(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Main: centered editorial layout */}
      <section className="relative min-h-[calc(100vh-120px)] flex flex-col items-center justify-center px-6 pt-24 pb-20 md:px-10">
        {/* Subtle grid background — twist */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px),
                             linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
          aria-hidden
        />

        <div className="relative w-full max-w-4xl mx-auto text-center">
          {/* Single bold title + animated underline — no label stack */}
          <h1
            className={`font-heading font-black uppercase italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter text-white transition-all duration-700 ${
              reveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {t('priceListPage.title')}
          </h1>
          <div
            className={`h-0.5 bg-gradient-to-r from-transparent via-white to-transparent mt-4 mx-auto transition-all duration-1000 ease-out ${
              lineReady ? 'w-full max-w-[200px] opacity-60' : 'w-0 opacity-0'
            }`}
          />

          {/* Document-style block: image as "sheet" with frame and slight rotation */}
          <div
            className={`mt-16 md:mt-20 transition-all duration-1000 ease-out ${
              reveal ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98]'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="block w-full text-left focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-4 focus:ring-offset-black rounded-lg group"
              aria-label={t('priceListPage.viewFullSize')}
            >
              <div className="relative inline-block w-full max-w-2xl mx-auto">
                {/* Paper / document frame */}
                <div
                  className="relative rounded-lg overflow-hidden border-2 border-zinc-700/80 bg-zinc-900/50 p-3 sm:p-4 shadow-[0_25px_80px_-20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.04)] transition-transform duration-500 group-hover:border-zinc-600 group-hover:shadow-[0_30px_90px_-20px_rgba(0,0,0,0.7)]"
                  style={{ transform: 'rotate(-0.5deg)' }}
                >
                  {/* Inner "paper" edge */}
                  <div className="absolute inset-3 sm:inset-4 rounded-md border border-white/10 pointer-events-none" />
                  <img
                    src={PRICE_LIST_SRC}
                    alt="F1RST-WASH Berlin price list"
                    className="relative w-full h-auto object-contain rounded-md cursor-zoom-in transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
                {/* Zoom hint */}
                <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  <Maximize2 size={14} /> {t('priceListPage.tapToZoom')}
                </div>
              </div>
            </button>
          </div>

          {/* One-line tagline — no long paragraph */}
          <p
            className={`mt-10 text-zinc-500 text-sm font-medium tracking-wide max-w-md mx-auto transition-all duration-700 delay-300 ${
              reveal ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {t('priceListPage.intro')}
          </p>

          {/* CTA strip: full-width feel, different from stacked buttons */}
          <div
            className={`mt-14 pt-10 border-t border-zinc-800/80 flex flex-wrap items-center justify-center gap-6 sm:gap-10 transition-all duration-700 delay-500 ${
              reveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <button
              type="button"
              onClick={() => navigate('/book')}
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3.5 font-heading font-black uppercase italic text-xs tracking-tight hover:bg-zinc-200 transition-colors rounded-md"
            >
              <Calendar size={16} /> {t('priceListPage.bookCta')}
            </button>
            <a
              href={PRICE_LIST_SRC}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
            >
              {t('footer.viewFullSize')}
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox — unchanged */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t('priceListPage.listHeading')}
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
              src={PRICE_LIST_SRC}
              alt="F1RST-WASH Berlin price list – full size"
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

export default PriceListPage;
