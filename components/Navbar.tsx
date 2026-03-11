
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const { t, language, setLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [catalogOpen, setCatalogOpen] = useState(false);

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const closeCatalog = () => setCatalogOpen(false);

  return (
    <>
      <nav 
        className={`fixed w-full z-[100] transition-all duration-500 px-4 md:px-6 py-4 ${
          isScrolled ? 'bg-black/95 border-b border-zinc-800 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center relative z-[110]">
          {/* New Brand Logo */}
          <div 
            className="flex items-center group cursor-pointer" 
            onClick={handleLogoClick}
          >
            <img 
              src="/images/logonew.png" 
              alt="F1RSTWASH EXCLUSIVE" 
              className="h-20 md:h-24 w-auto transform group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<div class="flex items-center gap-2"><div class="w-8 h-8 bg-white flex items-center justify-center rounded-sm"><span class="text-black font-black italic">F1</span></div><span class="font-heading font-black text-xl uppercase italic">RST-WASH</span></div>';
              }}
            />
          </div>

          {/* Language Switcher + Menu (catalog) button */}
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex items-center gap-2 md:gap-3 text-[10px] font-black tracking-[0.2em]">
              <button 
                onClick={() => setLanguage('de')}
                className={`transition-colors py-2 px-1 ${language === 'de' ? 'text-white underline underline-offset-4' : 'text-zinc-600 hover:text-zinc-400'}`}
              >
                DE
              </button>
              <span className="text-zinc-800 font-light">|</span>
              <button 
                onClick={() => setLanguage('en')}
                className={`transition-colors py-2 px-1 ${language === 'en' ? 'text-white underline underline-offset-4' : 'text-zinc-600 hover:text-zinc-400'}`}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              onClick={() => setCatalogOpen(true)}
              className="p-2 -m-2 text-zinc-400 hover:text-white transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 focus:ring-offset-black"
              aria-label={t('nav.menu')}
            >
              <Menu size={24} strokeWidth={2} />
            </button>
          </div>
        </div>
      </nav>

      {/* Catalog overlay – full screen on mobile, panel on desktop */}
      <div
        className={`fixed inset-0 z-[200] transition-opacity duration-300 ${catalogOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!catalogOpen}
      >
        <button
          type="button"
          onClick={closeCatalog}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          aria-label="Close menu"
        />
        <div
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-zinc-950 border-l border-zinc-800 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            catalogOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b border-zinc-800">
            <span className="text-[10px] font-heading font-black uppercase tracking-[0.3em] text-zinc-500">
              {t('nav.menu')}
            </span>
            <button
              type="button"
              onClick={closeCatalog}
              className="p-2 -m-2 text-zinc-400 hover:text-white transition-colors rounded-lg"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-1">
            <Link
              to="/services"
              onClick={closeCatalog}
              className="py-4 px-4 rounded-lg text-left font-heading font-black uppercase tracking-wider text-white hover:bg-zinc-800/50 transition-colors"
            >
              {t('nav.services')}
            </Link>
            <Link
              to="/about"
              onClick={closeCatalog}
              className="py-4 px-4 rounded-lg text-left font-heading font-black uppercase tracking-wider text-white hover:bg-zinc-800/50 transition-colors"
            >
              {t('nav.about')}
            </Link>
            <Link
              to="/prices"
              onClick={closeCatalog}
              className="py-4 px-4 rounded-lg text-left font-heading font-black uppercase tracking-wider text-white hover:bg-zinc-800/50 transition-colors"
            >
              {t('nav.priceList')}
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
