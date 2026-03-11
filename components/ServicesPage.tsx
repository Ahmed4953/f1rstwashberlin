import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Wrench, Hammer, Layers, KeyRound } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const VICE_CYAN = '#00F2FF';
const VICE_PINK = '#FF2D55';

const services = [
  { key: 'premiumCleaning', icon: Sparkles },
  { key: 'detailing', icon: ShieldCheck },
  { key: 'smartRepair', icon: Wrench },
  { key: 'dentRemoval', icon: Hammer },
  { key: 'ppf', icon: Layers },
  { key: 'valet', icon: KeyRound },
];

const ServicesPage: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative py-24 md:py-32 px-6 overflow-hidden border-t border-zinc-900 will-change-transform">
        {/* Dot grid — full page */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(${VICE_PINK} 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
          aria-hidden
        />
        {/* Ambient gradient — full height (top to bottom) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.04) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.02) 100%)',
          }}
          aria-hidden
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-full min-h-[120vh] bg-gradient-to-b from-white/[0.03] via-transparent to-white/[0.02] rounded-full blur-3xl pointer-events-none" />

        {/* Central rotating 3D ring — background accent */}
        <motion.div
          className="absolute left-1/2 top-[220px] md:top-[260px] -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-56 md:h-56 pointer-events-none z-0 opacity-40"
          style={{ perspective: 500 }}
          animate={{ rotateY: 360, rotateX: 12 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        >
          <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-[#00F2FF]/40"
              style={{ boxShadow: `0 0 40px ${VICE_CYAN}20` }}
              animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-6 rounded-full border border-[#FF2D55]/30"
              animate={{ rotateZ: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-12 rounded-full border border-[#00F2FF]/20"
              animate={{ rotateZ: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </motion.div>

        <div className="relative max-w-6xl mx-auto z-10">
          {/* Header + intro */}
          <motion.header
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#00F2FF] text-[10px] font-heading uppercase tracking-[0.4em] mb-3">
              {t('services.label')}
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black uppercase italic tracking-tighter text-white mb-6">
              {t('services.title')}
            </h1>
            <p className="max-w-2xl mx-auto text-zinc-400 text-lg md:text-xl leading-relaxed">
              {t('servicesPage.intro')}
            </p>
          </motion.header>

          {/* Animated scan line */}
          <motion.div
            className="absolute left-0 right-0 h-px z-20 pointer-events-none"
            style={{
              background: `linear-gradient(90deg, transparent, ${VICE_CYAN}, transparent)`,
              opacity: 0.35,
            }}
            animate={{ top: ['15%', '85%', '15%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />

          {/* 6 service cards with descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" style={{ perspective: 1200 }}>
            {services.map(({ key, icon: Icon }, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group relative"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  className="relative h-full min-h-[240px] rounded-2xl border overflow-hidden cursor-pointer min-w-0"
                  style={{
                    background: 'linear-gradient(145deg, rgba(24,24,27,0.97) 0%, rgba(9,9,11,0.99) 100%)',
                    borderColor: hovered === i ? 'rgba(0,242,255,0.4)' : 'rgba(63,63,70,0.6)',
                    boxShadow: hovered === i ? `0 0 40px -10px ${VICE_CYAN}40` : '0 25px 50px -12px rgba(0,0,0,0.5)',
                    transformStyle: 'preserve-3d',
                  }}
                  animate={{
                    rotateY: hovered === i ? 4 : 0,
                    rotateX: hovered === i ? -3 : 0,
                    scale: hovered === i ? 1.02 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                >
                  <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-white/10 pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-[#00F2FF]/20 pointer-events-none" />

                  <motion.div
                    className="absolute -top-20 -right-20 w-40 h-40 rounded-full pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${VICE_CYAN}20 0%, transparent 70%)` }}
                    animate={{ opacity: hovered === i ? 1 : 0, scale: hovered === i ? 1 : 0.8 }}
                    transition={{ duration: 0.3 }}
                  />

                  <div className="relative p-6 md:p-8 h-full flex flex-col min-h-0 overflow-hidden">
                    <span className="text-[10px] font-mono text-[#00F2FF]/80 uppercase tracking-[0.3em] mb-3 shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-start gap-4 mb-4 shrink-0 min-w-0">
                      <motion.div
                        className="w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 bg-black/40 text-[#00F2FF] shrink-0"
                        animate={{ rotate: hovered === i ? 5 : 0 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <Icon size={26} strokeWidth={1.5} />
                      </motion.div>
                      <h2 className="font-heading font-black uppercase italic text-xl md:text-2xl text-white tracking-tight break-words min-w-0">
                        {t(`services.${key}.title`)}
                      </h2>
                    </div>
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-4 flex-1 min-h-0 overflow-hidden break-words">
                      {t(`services.${key}.desc`)}
                    </p>
                    <motion.div
                      className="h-px bg-gradient-to-r from-[#00F2FF] to-transparent mt-auto"
                      initial={{ width: 0 }}
                      animate={{ width: hovered === i ? 80 : 48 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Editorial text block — staggered, gradient, not basic */}
          <motion.div
            className="mt-24 md:mt-32 relative max-w-3xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            <div className="relative pl-8 md:pl-10 py-2">
              <motion.p
                className="font-heading font-black italic text-2xl md:text-4xl lg:text-5xl text-white tracking-tight leading-[1.1]"
                variants={{ hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.5 }}
              >
                {t('servicesPage.blockLine1')}{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: `linear-gradient(90deg, ${VICE_CYAN}, ${VICE_PINK})` }}
                >
                  {t('servicesPage.blockLine2')}
                </span>
              </motion.p>
              <motion.p
                className="mt-6 text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl"
                variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5 }}
              >
                {t('servicesPage.blockLine3')}
              </motion.p>
            </div>
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-px rounded-full"
              style={{
                background: `linear-gradient(180deg, ${VICE_CYAN}, transparent 40%, transparent 60%, ${VICE_PINK})`,
                transformOrigin: 'top',
              }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.div>

          {/* CTA */}
          <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <button
              type="button"
              onClick={() => navigate('/book')}
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 font-heading font-black uppercase italic text-sm tracking-tight hover:bg-zinc-200 transition-colors rounded-lg"
            >
              {t('hero.ctaPrimary')}
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
