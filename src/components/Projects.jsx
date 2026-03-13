import { useTheme } from '../context/ThemeContext';
import { useInView } from '../hooks/useInView';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import excelImg from '../assets/superSotre dashboard.png';
import powerbiImg from '../assets/e-comerce.png';

const projects = [
  {
    title: 'Excel Sales Analysis Dashboard',
    description:
      'Interactive FMCG sales dashboard (2022–2024) with pivot tables, KPI cards, and charts tracking sales by region, channel, category, and brand.',
    tech: ['Excel', 'Pivot Tables', 'Charts', 'Data Cleaning'],
    image: excelImg,
    github: '#',
    demo: '#',
  },
  {
    title: 'Power BI E-Commerce Dashboard',
    description:
      'Dynamic Power BI dashboard with DAX measures, interactive filters, and drill-through reports for comprehensive e-commerce sales analytics.',
    tech: ['Power BI', 'DAX', 'Power Query', 'Data Modeling'],
    image: powerbiImg,
    github: '#',
    demo: '#',
  },
  {
    title: 'SQL Book Store Database Project',
    description:
      'Designed and queried a relational database for a bookstore, including complex joins, subqueries, and stored procedures for inventory management.',
    tech: ['SQL', 'Database Design', 'Stored Procedures', 'Joins'],
    image: null,
    github: '#',
    demo: '#',
  },
];

export default function Projects() {
  const { dark } = useTheme();
  const [ref, inView] = useInView(0.1);

  return (
    <section id="projects" ref={ref} className={`section-padding ${dark ? 'bg-navy-950' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto">
        <div className={`reveal ${inView ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className={`max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Real-world data projects that showcase analytical skills &amp; technical expertise.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-navy-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`reveal ${inView ? 'visible' : ''} group relative rounded-2xl overflow-hidden hover-lift ${
                dark ? 'glass border-navy-700/40' : 'glass-light'
              }`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Card image header */}
              <div className="relative h-52 overflow-hidden">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center ${
                    dark ? 'bg-navy-800/60' : 'bg-gradient-to-br from-blue-500/10 to-cyan-500/5'
                  }`}>
                    <span className={`text-4xl font-bold ${dark ? 'text-navy-600' : 'text-navy-200'}`}>SQL</span>
                  </div>
                )}
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className={`text-lg font-bold mb-2 ${dark ? 'text-gray-100' : 'text-navy-900'}`}>
                  {p.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-4 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        dark
                          ? 'bg-navy-800 text-navy-300 border border-navy-700/40'
                          : 'bg-navy-50 text-navy-700 border border-navy-200'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      dark
                        ? 'bg-navy-800 text-gray-300 hover:bg-navy-700'
                        : 'bg-gray-100 text-navy-800 hover:bg-gray-200'
                    }`}
                  >
                    <FiGithub size={16} /> GitHub
                  </a>
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-navy-600 to-purple-600 text-white hover:opacity-90 transition-opacity"
                  >
                    <FiExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
