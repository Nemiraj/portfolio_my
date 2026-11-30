import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight } from 'lucide-react';
import { experience } from '../data/experience';
import BgLines from '../components/ui/BgLines';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="relative py-24 lg:py-32 bg-[#131313]">
      <BgLines />

      <div ref={ref} className="nox-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Signature Noxfolio Big Asterisk Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 flex justify-center lg:justify-start lg:mt-20"
          >
            <div className="w-[200px] h-[200px] xl:w-[260px] xl:h-[260px] rounded-full bg-[#1F1F1F] border border-white/10 flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="w-28 h-28 xl:w-36 xl:h-36 text-[#C9F31D] animate-spin-slow"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="52" y="8" width="16" height="104" rx="8" />
                <rect x="52" y="8" width="16" height="104" rx="8" transform="rotate(60 60 60)" />
                <rect x="52" y="8" width="16" height="104" rx="8" transform="rotate(120 60 60)" />
              </svg>
            </div>
          </motion.div>

          {/* Right Column: Resume Heading + 2x2 Grid Card */}
          <div className="lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-12 max-w-2xl"
            >
              <span className="block text-base font-medium text-white/65 mb-3">My Resume</span>
              <h2
                className="text-3xl sm:text-4xl lg:text-[45px] font-medium leading-[1.2] text-white"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Real <span className="text-[#C9F31D]">Problem Solutions</span> Experience
              </h2>
            </motion.div>

            {/* Noxfolio Resume Items Box with Vertical Center Divider */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative bg-[#1F1F1F] border border-white/10 rounded-[15px] p-8 sm:p-12 lg:p-14"
            >
              {/* Center vertical hairline divider on desktop */}
              <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[72%] bg-white/10" />

              <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
                {experience.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                    className="flex items-start gap-5 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#131313] border border-white/10 text-white/40 group-hover:bg-[#C9F31D] group-hover:border-[#C9F31D] group-hover:text-[#070707] flex items-center justify-center flex-shrink-0 transition-all duration-300 mt-1">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-sm text-white/60 mb-3">{exp.duration}</span>
                      <h4
                        className="text-xl sm:text-2xl font-medium text-white mb-1.5 group-hover:text-[#C9F31D] transition-colors"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {exp.role}
                      </h4>
                      <span className="block text-sm text-white/40 mb-3">{exp.company}</span>
                      <p className="text-sm text-white/60 leading-relaxed">
                        {exp.responsibilities[0]}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
