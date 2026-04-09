import { useTheme } from '../context/ThemeContext';
import { HiOutlineDownload, HiOutlineMail } from 'react-icons/hi';
import { FiArrowDown } from 'react-icons/fi';
import resumePdf from '../assets/Akshay1Resume.pdf';

export default function Hero() {
  const { dark } = useTheme();

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
        dark
          ? 'bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950'
          : 'bg-gradient-to-br from-white via-navy-50 to-white'
      }`}
    >
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full blur-[120px] animate-pulse-soft ${
            dark ? 'bg-navy-600/20' : 'bg-navy-300/30'
          }`}
        />
        <div
          className={`absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full blur-[120px] animate-pulse-soft ${
            dark ? 'bg-purple-600/15' : 'bg-purple-300/25'
          }`}
          style={{ animationDelay: '2s' }}
        />
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] ${
            dark ? 'bg-navy-500/10' : 'bg-navy-200/20'
          }`}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
        {/* Badge */}
        <div className="animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <span
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 ${
              dark
                ? 'bg-navy-800/60 text-navy-300 border border-navy-700/50'
                : 'bg-navy-100 text-navy-700 border border-navy-200'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for opportunities
          </span>
        </div>

        {/* Name */}
        <h1
          className="animate-fadeInUp text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4"
          style={{ animationDelay: '0.2s' }}
        >
          Hi, I&apos;m{' '}
          <span className="gradient-text">Akashy Pal</span>
        </h1>

        {/* Title */}
        <h2
          className={`animate-fadeInUp text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 ${
            dark ? 'text-gray-300' : 'text-navy-700'
          }`}
          style={{ animationDelay: '0.35s' }}
        >
          Data Analyst
        </h2>

        {/* Intro */}
        <p
          className={`animate-fadeInUp text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed ${
            dark ? 'text-gray-400' : 'text-gray-600'
          }`}
          style={{ animationDelay: '0.5s' }}
        >
          I transform raw data into actionable insights using <strong>Excel</strong>,{' '}
          <strong>SQL</strong>, <strong>Power BI</strong>, and <strong>Python</strong>.
          Passionate about uncovering trends and driving data-driven decisions.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fadeInUp flex flex-wrap justify-center gap-4" style={{ animationDelay: '0.65s' }}>
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-navy-600 to-purple-600 text-white font-semibold shadow-lg shadow-navy-500/25 hover:shadow-navy-500/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            View Projects
            <FiArrowDown className="group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            download
            className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
              dark
                ? 'bg-navy-800 text-gray-200 border border-navy-700 hover:bg-navy-700'
                : 'bg-white text-navy-800 border border-gray-200 shadow-md hover:shadow-lg'
            }`}
          >
            <HiOutlineDownload size={18} />
            Download Resume
          </a>
          <a
            href="#contact"
            className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
              dark
                ? 'bg-navy-800 text-gray-200 border border-navy-700 hover:bg-navy-700'
                : 'bg-white text-navy-800 border border-gray-200 shadow-md hover:shadow-lg'
            }`}
          >
            <HiOutlineMail size={18} />
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <FiArrowDown className={`text-2xl ${dark ? 'text-gray-500' : 'text-gray-400'}`} />
      </div>
    </section>
  );
}
