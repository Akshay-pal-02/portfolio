import { useTheme } from '../context/ThemeContext';
import { useInView } from '../hooks/useInView';
import { SiPython } from 'react-icons/si';
import { HiOutlineLightBulb, HiOutlineChartBar, HiOutlineTable } from 'react-icons/hi';
import { FiDatabase, FiBarChart2, FiPieChart } from 'react-icons/fi';

export default function About() {
  const { dark } = useTheme();
  const [ref, inView] = useInView(0.2);

  const highlights = [
    { icon: <HiOutlineTable size={24} />, label: 'Excel Expert' },
    { icon: <FiDatabase size={24} />, label: 'SQL Proficient' },
    { icon: <FiBarChart2 size={24} />, label: 'Power BI Specialist' },
    { icon: <SiPython size={24} />, label: 'Python (Pandas)' },
    { icon: <HiOutlineChartBar size={24} />, label: 'Data Visualization' },
    { icon: <FiPieChart size={24} />, label: 'Statistics & Analysis' },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className={`section-padding ${dark ? 'bg-navy-950' : 'bg-white'}`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className={`reveal ${inView ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-navy-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className={`reveal-left ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-6">
              <HiOutlineLightBulb
                size={28}
                className={dark ? 'text-yellow-400' : 'text-navy-600'}
              />
              <h3 className={`text-xl font-semibold ${dark ? 'text-gray-200' : 'text-navy-800'}`}>
                Who I Am
              </h3>
            </div>
            <p className={`text-base leading-relaxed mb-6 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              I am an aspiring <strong>Data Analyst</strong> currently pursuing <strong>MCA</strong>, with a strong interest in transforming raw data into meaningful insights. I enjoy working with data to discover patterns, solve problems, and support data-driven decisions.
            </p>
            <p className={`text-base leading-relaxed mb-6 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              I have hands-on experience with <strong>Excel, SQL, Power BI, Python, and Statistics</strong> through academic projects and self-learning. I have built projects like Sales Analysis Dashboard, Excel Data Analysis, and Power BI reports to practice real-world data analysis.
            </p>
            <p className={`text-base leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              I am continuously learning new tools and techniques to improve my data visualization, data cleaning, and analytical skills.
            </p>
          </div>

          {/* Highlight cards */}
          <div className={`reveal-right ${inView ? 'visible' : ''} grid grid-cols-2 sm:grid-cols-3 gap-4`} style={{ transitionDelay: '0.3s' }}>
            {highlights.map((h, i) => (
              <div
                key={h.label}
                className={`reveal-scale ${inView ? 'visible' : ''} flex flex-col items-center gap-3 p-5 rounded-2xl text-center hover-lift cursor-default ${
                  dark ? 'glass border-navy-700/40' : 'glass-light'
                }`}
                style={{ transitionDelay: `${0.4 + i * 0.1}s` }}
              >
                <span className={dark ? 'text-navy-400' : 'text-navy-600'}>
                  {h.icon}
                </span>
                <span className={`text-sm font-medium ${dark ? 'text-gray-300' : 'text-navy-800'}`}>
                  {h.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
