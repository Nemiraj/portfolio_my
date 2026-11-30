import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, Mail, Phone, ArrowUpRight, Code2 } from 'lucide-react';
import BgLines from '../components/ui/BgLines';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const specialties = [
    'Full Stack Development',
    'RESTful APIs & Databases',
    'AI Module Design',
    'Web & App Design',
  ];

  return (
    <section id="about" className="relative py-6 px-3 sm:px-6 bg-[#131313]">
      <BgLines />

      <div ref={ref} className="for-bgc-black relative z-10 py-20 lg:py-28 px-4 sm:px-8 border border-white/5">
        <div className="nox-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 xl:gap-20 items-center">
            {/* Left Column: About Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <span className="block text-base font-medium text-white/65 mb-3">About Me</span>
              <h2
                className="text-3xl sm:text-4xl lg:text-[45px] font-medium leading-[1.2] text-white mb-6"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Professional <span className="text-[#C9F31D]">Problem Solutions</span> For Digital
                Products
              </h2>
              <p className="text-white/65 text-base leading-[1.8] max-w-[620px] mb-8">
                I&apos;m Nemiraj B, a Full Stack &amp; Backend Developer and Computer Science
                graduate from Davanagere, Karnataka. I specialize in crafting scalable web
                applications, clean RESTful APIs, database-driven systems, and intelligent AI
                modules using React JS, Django, PHP, Node JS, and Android Studio.
              </p>

              {/* Noxfolio 2-column checkmark list */}
              <ul className="grid sm:grid-cols-2 gap-y-4 gap-x-8 mb-9">
                {specialties.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-white text-lg font-medium"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    <Check className="w-5 h-5 text-[#C9F31D] flex-shrink-0" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Noxfolio About Info Box */}
              <div className="bg-[#1F1F1F] border border-white/10 rounded-[20px] px-6 sm:px-9 py-5 max-w-[620px] flex flex-wrap gap-y-5 gap-x-10">
                <a href="mailto:yuvanemiraj@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-[#C9F31D] text-[#070707] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="leading-snug">
                    <span className="block text-xs text-white/60">Email Me</span>
                    <span className="text-base sm:text-lg font-medium text-white group-hover:text-[#C9F31D] transition-colors">
                      yuvanemiraj@gmail.com
                    </span>
                  </div>
                </a>

                <a href="tel:+917975245016" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-[#C9F31D] text-[#070707] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="leading-snug">
                    <span className="block text-xs text-white/60">Make A Call</span>
                    <span className="text-base sm:text-lg font-medium text-white group-hover:text-[#C9F31D] transition-colors">
                      +91 7975245016
                    </span>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Right Column: Portrait with Rotating Dot Shape & 2 Floating White Pill Badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="relative pl-6 sm:pl-12 max-w-[460px] mx-auto">
                {/* Rotating decorative dotted badge */}
                <svg
                  viewBox="0 0 120 120"
                  className="absolute -left-2 sm:-left-6 top-16 w-24 h-24 text-[#C9F31D]/50 animate-spin-slow pointer-events-none"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="4 8"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="36"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="2 6"
                  />
                </svg>

                {/* Portrait Card */}
                <div className="relative rounded-2xl overflow-hidden bg-[#131313] border border-white/10">
                  <img
                    src="/images/profile_img.jpg"
                    alt="Nemiraj B"
                    className="w-full aspect-[4/5] object-cover object-top"
                  />
                </div>

                {/* Floating White Pill Badge 1 */}
                <motion.a
                  href="#skills"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  className="absolute left-0 sm:-left-4 bottom-[36%] bg-white text-[#070707] rounded-full py-2.5 pl-3.5 pr-5 shadow-2xl flex items-center gap-3 hover:bg-[#C9F31D] transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-[#C9F31D] text-[#070707] flex items-center justify-center flex-shrink-0">
                    <Code2 className="w-4 h-4" />
                  </span>
                  <span
                    className="font-bold text-sm sm:text-base text-[#070707] whitespace-nowrap"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Full Stack Developer
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#070707]" />
                </motion.a>

                {/* Floating White Pill Badge 2 */}
                <motion.a
                  href="#contact"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="absolute -left-2 sm:-left-8 bottom-[14%] bg-white text-[#070707] rounded-full py-1.5 pl-1.5 pr-5 shadow-2xl flex items-center gap-3 hover:bg-[#C9F31D] transition-colors"
                >
                  <img
                    src="/images/profile_img.jpg"
                    alt="Nemiraj B"
                    className="w-10 h-10 rounded-full object-cover object-top border border-black/15"
                  />
                  <span
                    className="font-bold text-sm sm:text-base text-[#070707] whitespace-nowrap"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Nemiraj B
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#070707]" />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
