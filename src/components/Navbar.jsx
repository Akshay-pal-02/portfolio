import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { BsSun, BsMoonStars } from 'react-icons/bs';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? dark
            ? 'bg-navy-950/80 backdrop-blur-xl shadow-lg shadow-navy-950/30'
            : 'bg-white/80 backdrop-blur-xl shadow-lg shadow-gray-200/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#" className="text-2xl font-bold tracking-tight">
          <span className="gradient-text">Akshay </span>
          <span className={dark ? 'text-gray-300' : 'text-navy-900'}></span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-sm font-medium transition-colors duration-200 hover:text-navy-500 ${
                dark ? 'text-gray-300' : 'text-navy-800'
              }`}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className={`p-2 rounded-xl transition-colors duration-200 cursor-pointer ${
              dark
                ? 'bg-navy-800 text-yellow-400 hover:bg-navy-700'
                : 'bg-navy-100 text-navy-700 hover:bg-navy-200'
            }`}
          >
            {dark ? <BsSun size={18} /> : <BsMoonStars size={18} />}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className={`p-2 rounded-xl cursor-pointer ${
              dark ? 'bg-navy-800 text-yellow-400' : 'bg-navy-100 text-navy-700'
            }`}
          >
            {dark ? <BsSun size={18} /> : <BsMoonStars size={18} />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className={`cursor-pointer ${dark ? 'text-gray-300' : 'text-navy-900'}`}
          >
            {open ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        } ${
          dark ? 'bg-navy-950/95 backdrop-blur-xl' : 'bg-white/95 backdrop-blur-xl'
        }`}
      >
        <div className="flex flex-col gap-4 px-6 py-6">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-base font-medium transition-colors hover:text-navy-500 ${
                dark ? 'text-gray-300' : 'text-navy-800'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
