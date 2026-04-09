import { useTheme } from '../context/ThemeContext';
import { useInView } from '../hooks/useInView';
import { HiOutlineBadgeCheck } from 'react-icons/hi';
import { FiGrid, FiBarChart2, FiDatabase, FiFilter } from 'react-icons/fi';

import cert1 from '../assets/Certificate_SC-099823D135.png';
import cert2 from '../assets/Certificate_SC-6BE324A624.png';
import cert3 from '../assets/Certificate_SC-A127EE9715.png';
import cert4 from '../assets/Certificate_SC-E25E67D3E9.png';
import cert5 from '../assets/apnaCollege.jpg';
import cert6 from '../assets/samtrix.jpg';
import cert7 from '../assets/Reasoning_with_Python.jpg';

const certificates = [
  {
    name: 'Excel Mastery',
    issuer: 'Professional Certification',
    icon: <FiGrid size={36} />,
    color: 'text-green-500',
    bg: 'from-green-500/15 to-emerald-500/5',
    image: cert1,
  },
  {
    name: 'Excel Marathon',
    issuer: 'Professional Certification',
    icon: <FiFilter size={36} />,
    color: 'text-orange-500',
    bg: 'from-orange-500/15 to-red-500/5',
    image: cert2,
  },
  {
    name: 'Power BI Mastery',
    issuer: 'Professional Certification',
    icon: <FiBarChart2 size={36} />,
    color: 'text-yellow-500',
    bg: 'from-yellow-500/15 to-amber-500/5',
    image: cert3,
  },
  {
    name: 'Power BI Marathon',
    issuer: 'Professional Certification',
    icon: <FiDatabase size={36} />,
    color: 'text-blue-500',
    bg: 'from-blue-500/15 to-cyan-500/5',
    image: cert4,
  },
  {
    name: 'Full Stack Web Development',
    issuer: 'APNA College',
    icon: <FiGrid size={36} />,
    color: 'text-green-500',
    bg: 'from-green-500/15 to-emerald-500/5',
    image: cert5,
  },
   {
    name: 'Machine Learning and Pattern Recognition',
    issuer: 'Samatrix.io',
    icon: <FiFilter size={36} />,
    color: 'text-orange-500',
    bg: 'from-orange-500/15 to-red-500/5',
    image: cert6,
  },
  {
    name: 'Probabilistic Modeling and reasoning with Python',
    issuer: 'Samatrix.io',
    icon: <FiGrid size={36} />,
    color: 'text-green-500',
    bg: 'from-green-500/15 to-emerald-500/5',
    image: cert7,
  },
];

export default function Certificates() {
  const { dark } = useTheme();
  const [ref, inView] = useInView(0.15);

  return (
    <section
      id="certificates"
      ref={ref}
      className={`section-padding ${
        dark
          ? 'bg-gradient-to-b from-navy-950 via-navy-900/50 to-navy-950'
          : 'bg-gradient-to-b from-navy-50 via-white to-navy-50'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className={`reveal ${inView ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="gradient-text">Certificates</span>
          </h2>
          <p className={`max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Professional certifications that validate my expertise.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-navy-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((c, i) => (
            <div
              key={c.name}
              className={`reveal ${inView ? 'visible' : ''} group relative p-6 sm:p-8 rounded-2xl text-center hover-lift cursor-default overflow-hidden flex flex-col items-center ${
                dark ? 'glass border-navy-700/40' : 'glass-light'
              }`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {/* Gradient bg on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${c.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
              />

              <div className="relative z-10 w-full flex flex-col items-center flex-grow">
                {c.image ? (
                  <div className="w-full mb-4 rounded-lg overflow-hidden border border-gray-200 dark:border-navy-600">
                    <img
                      src={c.image}
                      alt={c.name}
                      className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div
                    className={`${c.color} mb-4 inline-block transition-transform duration-300 group-hover:scale-110`}
                  >
                    {c.icon}
                  </div>
                )}

                <div className="flex items-center justify-center gap-1 mb-2 mt-auto">
                  <HiOutlineBadgeCheck
                    className={dark ? 'text-emerald-400' : 'text-emerald-500'}
                    size={18}
                  />
                  <span className={`text-xs font-medium ${dark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                    Verified
                  </span>
                </div>

                <h3 className={`text-lg font-bold mb-1 ${dark ? 'text-gray-100' : 'text-navy-900'}`}>
                  {c.name}
                </h3>
                <p className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-500'}`}>
                  {c.issuer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
