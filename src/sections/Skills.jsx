import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import BgLines from '../components/ui/BgLines';

const coreSkills = [
  { name: 'HTML & CSS', icon: 'Code', level: 80 },
  { name: 'React JS', icon: 'Atom', level: 75 },
  { name: 'JavaScript', icon: 'FileCode', level: 70 },
  { name: 'Node JS', icon: 'Cpu', level: 60 },
  { name: 'Django', icon: 'Server', level: 80 },
  { name: 'PHP', icon: 'Layers', level: 80 },
  { name: 'Machine Learning', icon: 'Sparkles', level: 50 },
  { name: 'Android Studio', icon: 'Smartphone', level: 70 },
];

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const getIcon = (iconName) => {
    const Icon = Icons[iconName];
    return Icon ? Icon : Icons.Code;
  };

  return (
    <section id="skills" className="relative py-6 px-3 sm:px-6 bg-[#131313]">
      <BgLines />

      <div ref={ref} className="for-bgc-black relative z-10 py-20 lg:py-28 px-4 sm:px-8 border border-white/5">
        <div className="nox-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 xl:gap-20 items-center">
            {/* Left Column: Title, Bio, CTA */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <span className="block text-base font-medium text-white/65 mb-3">My Skills</span>
              <h2
                className="text-3xl sm:text-4xl lg:text-[45px] font-medium leading-[1.2] text-white mb-6"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Let&apos;s Explore Popular{' '}
                <span className="text-[#C9F31D]">Skills &amp; Experience</span>
              </h2>
              <p className="text-white/65 text-base leading-[1.8] mb-9">
                Hands-on expertise spanning frontend engineering, backend APIs, relational
                databases, machine learning modules, and mobile application interfaces—focused on
                performance, scalability, and clean code.
              </p>
              <a href="#projects" className="theme-btn">
                Learn More <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Right Column: Noxfolio 4x2 Square Skill Tiles with Lime Hover Pill */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {coreSkills.map((skill, index) => {
                  const Icon = getIcon(skill.icon);
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 25 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: index * 0.06 }}
                      className="group bg-[#1F1F1F] border border-white/10 hover:border-[#C9F31D] rounded-[14px] pt-7 px-3 pb-3 text-center transition-all duration-300"
                    >
                      <div className="w-12 h-12 mx-auto rounded-xl bg-[#131313] border border-white/10 text-[#C9F31D] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h5
                        className="text-base font-medium text-white mb-4 truncate px-1"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {skill.name}
                      </h5>
                      <span
                        className="block py-2.5 px-2 rounded-[12px] bg-[#131313] text-white/40 group-hover:bg-[#C9F31D] group-hover:text-[#070707] text-lg font-semibold leading-none transition-all duration-300"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {skill.level}%
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
