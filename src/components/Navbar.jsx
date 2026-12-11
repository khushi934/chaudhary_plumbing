import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import logo from '../assets/logo.webp';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.portfolio'), path: '/portfolio' },
    { name: t('nav.contact'), path: '/contact' }
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path) => location.pathname === path;
  
  const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hello, I need a plumber.")}`;

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
          ${scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3' 
            : 'bg-white border-b border-gray-100 shadow-sm py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <div className="flex items-center shrink-0">
              <Link to="/" onClick={closeMenu} className="flex items-center gap-3 group">
                {/* Circular logo with gradient ring */}
                <div className="relative">
                  <div className="w-11 h-11 md:w-13 md:h-13 rounded-full p-[2.5px] bg-gradient-to-tr from-brand-navy via-blue-500 to-teal-400 shadow-lg group-hover:shadow-blue-300/50 group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                    <div className="w-full h-full rounded-full overflow-hidden border-2 border-white">
                      <img
                        src={logo}
                        alt="Chaudhary Plumbing Works Logo"
                        width="52"
                        height="52"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  {/* Glow ring on hover */}
                  <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                </div>
                {/* Business name */}
                <div className="flex flex-col leading-tight">
                  <span className="font-extrabold text-base md:text-lg text-gray-900 tracking-tight group-hover:text-brand-navy transition-colors duration-200">
                    Chaudhary
                  </span>
                  <span className="text-[10px] font-bold text-teal-600 tracking-[0.15em] uppercase">
                    Plumbing Works
                  </span>
                </div>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-center gap-3 lg:gap-4 flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2 rounded-full text-base font-medium transition-all duration-300 ease-in-out shrink-0
                    ${isActive(link.path) 
                      ? 'bg-gray-100 text-brand-navy' 
                      : 'text-gray-600 hover:text-brand-navy hover:bg-gray-50'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <LanguageSwitcher />
              <a 
                href={whatsappUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center justify-center p-2.5 bg-green-50 text-brand-green rounded-full hover:bg-brand-green hover:text-white transition-all duration-300"
                aria-label="WhatsApp Us"
              >
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href={`tel:${BUSINESS.phone}`}
                className="group flex items-center gap-2 bg-brand-navy text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-900 shadow-md transition-all duration-300"
              >
                <Phone size={16} className="group-hover:animate-pulse" />
                <span>{t('nav.callUs')}</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-800 p-2 rounded-full hover:bg-gray-100 transition-colors focus:ring-2 focus:ring-gray-200 outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <div 
          className={`md:hidden absolute top-full left-0 w-full mt-2 transition-all duration-400 ease-in-out overflow-hidden Origin-top ${
            isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="mx-4 bg-white rounded-2xl shadow-[0_20px_40px_rgb(0,0,0,0.1)] border border-gray-100 p-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={`block px-5 py-3.5 rounded-xl text-base font-semibold transition-colors ${
                  isActive(link.path) 
                    ? 'bg-gray-50 text-brand-navy' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="col-span-2 flex justify-center mb-2">
                <LanguageSwitcher />
              </div>
              <a 
                href={whatsappUrl}
                target="_blank" 
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 bg-green-50 text-brand-green px-4 py-3.5 rounded-xl font-bold active:scale-95 transition-transform"
              >
                <MessageCircle size={18} />
                <span>{t('nav.chat')}</span>
              </a>
              <a 
                href={`tel:${BUSINESS.phone}`}
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 bg-brand-navy text-white px-4 py-3.5 rounded-xl font-bold active:scale-95 transition-transform shadow-md"
              >
                <Phone size={18} />
                <span>{t('nav.call')}</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
      {/* Spacer to prevent content jump due to fixed navbar */}
      <div className="h-20" />
    </>
  );
};

export default Navbar;
