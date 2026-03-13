import { useTheme } from '../context/ThemeContext';
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi';
import { HiOutlineChartBar } from 'react-icons/hi';

export default function Footer() {
  const { dark } = useTheme();

  const socials = [
    { icon: <FiGithub size={20} />, href: 'https://github.com/Akshay-pal-02', label: 'GitHub' },
    { icon: <FiLinkedin size={20} />, href: 'https://www.linkedin.com/in/akshay-pal-791269321/', label: 'LinkedIn' },
    { icon: <FiMail size={20} />, href: 'mailto:akashypal176@gmail.com', label: 'Email' },
  ];

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    'Data Analysis',
    'Dashboard Design',
    'Data Visualization',
    'SQL Database Design',
    'Business Intelligence',
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`relative border-t ${
        dark
          ? 'bg-navy-950 border-navy-800/50 text-gray-400'
          : 'bg-gradient-to-b from-white to-navy-50 border-gray-200 text-gray-500'
      }`}
    >
      {/* Main footer content */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="inline-flex items-center gap-2 text-2xl font-bold mb-4">
              <HiOutlineChartBar className={dark ? 'text-navy-400' : 'text-navy-600'} size={24} />
              <span className="gradient-text">Akshay</span>
              <span className={dark ? 'text-gray-300' : 'text-navy-900'}></span>
            </a>
            <p className={`text-sm leading-relaxed mb-5 ${dark ? 'text-gray-500' : 'text-gray-500'}`}>
              Data Analyst turning raw numbers into powerful insights. 
              Helping businesses make smarter decisions through data.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`p-2.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5 ${
                    dark
                      ? 'bg-navy-800 hover:bg-navy-700 text-gray-400 hover:text-gray-200'
                      : 'bg-white hover:bg-gray-100 text-gray-500 hover:text-navy-700 shadow-sm'
                  }`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
              dark ? 'text-gray-200' : 'text-navy-800'
            }`}>
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className={`text-sm transition-colors duration-200 hover:text-navy-500 ${
                      dark ? 'text-gray-500 hover:text-navy-400' : 'text-gray-500 hover:text-navy-600'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
              dark ? 'text-gray-200' : 'text-navy-800'
            }`}>
              What I Do
            </h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li
                  key={s}
                  className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-500'}`}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
              dark ? 'text-gray-200' : 'text-navy-800'
            }`}>
              Get In Touch
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:akashypal176@gmail.com"
                className={`text-sm transition-colors hover:text-navy-500 ${
                  dark ? 'text-gray-500' : 'text-gray-500'
                }`}
              >
                📧 akashypal176@gmail.com
              </a>
              <span className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-500'}`}>
                📍 India
              </span>
              <a
                href="#contact"
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-navy-600 to-purple-600 text-white hover:opacity-90 transition-opacity w-fit"
              >
                Let&apos;s Talk →
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 ${
          dark ? 'border-navy-800/50' : 'border-gray-200'
        }`}>
          <p className="text-xs flex items-center gap-1">
            Made with <FiHeart className="text-red-500" size={12} /> by Akshay Pal &copy;{' '}
            {new Date().getFullYear()}. All rights reserved.
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className={`group inline-flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer ${
              dark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-navy-700'
            }`}
          >
            Back to top
            <span className={`p-1.5 rounded-lg transition-all group-hover:-translate-y-0.5 ${
              dark ? 'bg-navy-800 group-hover:bg-navy-700' : 'bg-gray-100 group-hover:bg-gray-200'
            }`}>
              <FiArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
