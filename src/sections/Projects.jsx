import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, ChevronRight, Server } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { projects } from '../data/projects';
import BgLines from '../components/ui/BgLines';

const filterTabs = [
  { label: 'Show All', value: 'all' },
  { label: 'AI & ML', value: 'ai' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Web Platforms', value: 'web' },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.filter === activeFilter);

  return (
    <section id="projects" className="relative py-24 lg:py-32 bg-[#131313]">
      <BgLines />

      <div ref={ref} className="nox-container relative z-10">
        {/* Centered Noxfolio Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="block text-base font-medium text-white/65 mb-3">Latest Works</span>
          <h2
            className="text-3xl sm:text-4xl lg:text-[45px] font-medium leading-[1.2] text-white"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Explore My Popular <span className="text-[#C9F31D]">Projects</span>
          </h2>
        </motion.div>

        {/* Noxfolio Project Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-14 lg:mb-20">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={`px-5 py-2 rounded-full text-sm sm:text-base font-medium transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? 'bg-[#C9F31D] text-[#070707] border-[#C9F31D]'
                    : 'bg-[#1F1F1F] text-white/70 border-white/10 hover:border-[#C9F31D] hover:text-[#C9F31D]'
                }`}
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Noxfolio Alternating Split-Row Project Showcase */}
        <div className="space-y-16 lg:space-y-24">
          {filteredProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 35 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.35) }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center group"
              >
                {/* Project Image */}
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl overflow-hidden bg-[#1F1F1F] border border-white/10 group-hover:border-[#C9F31D]/60 transition-colors"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </a>
                </div>

                {/* Project Content */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1 lg:pr-8 xl:pr-14' : 'lg:order-2 lg:pl-8 xl:pl-14'
                  }`}
                >
                  <span className="block text-sm font-medium text-[#C9F31D] mb-3">
                    {project.category || 'Web Project'}
                  </span>
                  <h3
                    className="text-2xl sm:text-3xl lg:text-[40px] font-medium leading-[1.2] text-white mb-5"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#C9F31D] transition-colors"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p className="text-white/65 text-base leading-[1.8] mb-6">
                    {project.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1 rounded-full text-xs font-medium bg-[#1F1F1F] border border-white/10 text-white/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Signature Circular Details Button + GitHub Frontend/Backend Links */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title}`}
                      className="details-btn"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1F1F1F] border border-white/10 text-sm font-medium text-white/80 hover:border-[#C9F31D] hover:text-[#C9F31D] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      {project.backendUrl ? 'Frontend Code' : 'Source Code'}
                    </a>
                    {project.backendUrl && (
                      <a
                        href={project.backendUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1F1F1F] border border-white/10 text-sm font-medium text-white/80 hover:border-[#C9F31D] hover:text-[#C9F31D] transition-colors"
                      >
                        <Server className="w-4 h-4" />
                        Backend Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-16 lg:mt-20"
        >
          <a
            href="https://github.com/Nemiraj?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="theme-btn"
          >
            View All 45+ Repos <ChevronRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
