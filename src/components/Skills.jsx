import { useTheme } from '../context/ThemeContext';
import { useInView } from '../hooks/useInView';
import { SiPython } from 'react-icons/si';
import { HiOutlineChartBar } from 'react-icons/hi';
import { FiDatabase, FiTrendingUp, FiBarChart2, FiGrid, FiFilter, FiPieChart, FiTrash2 } from 'react-icons/fi';

const skills = [
  { name: 'Microsoft Excel', icon: <FiGrid size={28} />, level: 95, color: 'from-green-500 to-emerald-600' },
  { name: 'Power BI', icon: <FiBarChart2 size={28} />, level: 95, color: 'from-yellow-500 to-amber-600' },
  { name: 'SQL', icon: <FiDatabase size={28} />, level: 50, color: 'from-blue-500 to-cyan-600' },
  { name: 'Python', icon: <SiPython size={28} />, level: 70, color: 'from-sky-500 to-blue-600' },
  { name: 'Data Visualization', icon: <HiOutlineChartBar size={28} />, level: 85, color: 'from-purple-500 to-violet-600' },
  { name: 'Data Cleaning', icon: <FiTrash2 size={28} />, level: 80, color: 'from-red-500 to-pink-500' },
  { name: 'Power Query', icon: <FiFilter size={28} />, level: 75, color: 'from-orange-500 to-red-500' },
  { name: 'Statistics Basics', icon: <FiTrendingUp size={28} />, level: 60, color: 'from-teal-500 to-cyan-600' },
];

export default function Skills() {
  const { dark } = useTheme();
  const [ref, inView] = useInView(0.15);

  return (
    <section
      id="skills"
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
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className={`max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Tools and technologies I use to turn data into decisions.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-navy-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skills.map((s, i) => (
            <div
              key={s.name}
              className={`reveal ${inView ? 'visible' : ''} group relative p-6 rounded-2xl hover-lift cursor-default ${
                dark ? 'glass border-navy-700/40' : 'glass-light'
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div
                className={`mb-4 ${
                  dark ? 'text-navy-400 group-hover:text-navy-300' : 'text-navy-600 group-hover:text-navy-500'
                } transition-colors`}
              >
                {s.icon}
              </div>

              <div className="flex justify-between items-center mb-3">
                <h3 className={`font-semibold text-base ${dark ? 'text-gray-200' : 'text-navy-800'}`}>
                  {s.name}
                </h3>
                <span className={`text-sm font-medium ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {s.level}%
                </span>
              </div>

              <div className={`w-full h-2 rounded-full overflow-hidden ${dark ? 'bg-navy-800' : 'bg-gray-200'}`}>
                <div
                  className={`progress-bar ${inView ? 'fill' : ''} h-full rounded-full bg-gradient-to-r ${s.color}`}
                  style={{ width: inView ? `${s.level}%` : '0%', transitionDelay: `${0.5 + i * 0.1}s` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
