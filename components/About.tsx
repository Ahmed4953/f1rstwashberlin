import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

const DURATION_MS = 3000;
const STAT1_FINAL = 15;
const STAT2_FINAL = 4.9;

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

const About: React.FC = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [stat1, setStat1] = useState(0);
  const [stat2, setStat2] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        setIsVisible(true);
      },
      { threshold: 0.2, rootMargin: "0px 0px -80px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;
    const start = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / DURATION_MS, 1);
      const eased = easeOutQuart(progress);
      setStat1(eased * STAT1_FINAL);
      setStat2(Number((eased * STAT2_FINAL).toFixed(1)));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 bg-zinc-950 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="order-2 lg:order-1">
          <p
            className={`text-zinc-600 font-heading text-[10px] uppercase tracking-[0.4em] mb-6 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{ transition: "opacity 0.5s ease" }}
          >
            {t("about.label")}
          </p>

          {/* Editorial block — same style as Services page */}
          <motion.div
            className="relative max-w-xl"
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            <div className="relative pl-8 md:pl-10 py-2">
              <motion.h3
                className="font-heading font-black italic text-3xl md:text-4xl lg:text-5xl text-white tracking-tight leading-[1.1]"
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.5 }}
              >
                {t("about.blockLine1")}{" "}
                <span className="text-white">
                  {t("about.blockLine2")}
                </span>
              </motion.h3>
              <motion.p
                className="mt-6 text-zinc-400 text-lg leading-relaxed"
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5 }}
              >
                {t("about.p1")}
              </motion.p>
              <motion.p
                className="mt-4 text-zinc-400 text-lg leading-relaxed"
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5 }}
              >
                {t("about.p2")}
              </motion.p>
            </div>
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-px rounded-full bg-gradient-to-b from-white/80 via-white/20 to-white/80"
              style={{ transformOrigin: "top" }}
              variants={{ hidden: { scaleY: 0 }, visible: { scaleY: 1 } }}
              transition={{ duration: 0.7, delay: 0.2 }}
            />
          </motion.div>

          <div
            className={`grid grid-cols-2 gap-8 border-t border-zinc-800 pt-10 mt-10 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{ transition: "opacity 0.6s ease 0.4s" }}
          >
            <div
              className={`about-reveal about-reveal-delay-5 ${isVisible ? "is-visible" : ""}`}
            >
              <div className="about-stat-1-up text-4xl font-heading font-black italic about-stat-number">
                {Math.round(stat1)}k+
              </div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mt-2">
                {t("about.stat1")}
              </div>
            </div>
            <div
              className={`about-reveal about-reveal-delay-6 ${isVisible ? "is-visible" : ""}`}
            >
              <div className="text-4xl font-heading font-black italic about-stat-number">
                {stat2.toFixed(1)}/5
              </div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mt-2">
                {t("about.stat2")}
              </div>
            </div>
          </div>
        </div>

        <div
          className={`about-image-wrap relative group order-1 lg:order-2 ${isVisible ? "is-visible" : ""}`}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-2xl bg-zinc-900 border border-zinc-800">
            <img
              src="/images/porsche2.jpeg"
              alt="Premium car detailing excellence"
              className="about-image-img w-full h-full object-cover"
              fetchPriority="high"
              decoding="async"
            />
            {/* Quote as sleek bottom strip — photo stays visible, quote feels premium */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent pt-12 pb-5 px-5 md:px-6 border-t border-white/10">
              <p className="font-heading font-black italic uppercase tracking-tighter text-lg md:text-xl text-white/95 leading-tight drop-shadow-sm">
                {t("about.quote")}
              </p>
              <div className="w-10 h-0.5 bg-white/40 mt-3 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
