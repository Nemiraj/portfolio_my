import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { ChevronRight } from 'lucide-react';
import BgLines from '../components/ui/BgLines';

const RESUME_URL = 'https://drive.google.com/file/d/1hts7aQW9N_c8KZjGf3CBp05kEpO6aIl3/view?usp=drive_link';

const Hero = () => {
  const counters = [
    { value: 1, suffix: '+', label: 'Years Of Experience' },
    { value: 10, suffix: '+', label: 'Projects Complete' },
    { value: 5, suffix: '+', label: 'Client Satisfactions' },
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden bg-[#131313]">
      <BgLines />

      <div className="nox-container-wide relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Greeting, Title, Bio, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 order-1"
          >
            <span
              className="block text-3xl sm:text-4xl font-normal text-white/35 mb-2"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Hello, i&apos;m
            </span>
            <h1
              className="text-4xl sm:text-5xl xl:text-[62px] leading-[1.12] font-normal text-white mb-6"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              <strong className="font-bold text-[#C9F31D] block">Nemiraj B</strong>
              Full Stack Developer
            </h1>
            <p className="text-white/65 text-base leading-[1.8] max-w-[420px] mb-8">
              I&apos;m a passionate Backend Developer and Computer Science graduate with hands-on
              experience in building scalable web applications, RESTful APIs, and database-driven
              systems.
            </p>

            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
              <button onClick={scrollToContact} className="theme-btn">
                Hire Me <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="read-more-link"
              >
                Download Resume <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Center Column: Noxfolio Author Image with Dark Circle & Lime Progress Arc */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 order-2 flex justify-center"
          >
            <div className="relative w-full max-w-[460px] mx-auto pt-4 flex items-end justify-center overflow-hidden rounded-b-[460px]">
              {/* Signature deep black circle */}
              <div className="absolute left-1/2 -translate-x-1/2 top-6 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-[#070707] -z-20" />

              {/* Signature Noxfolio progress arc decorative SVG */}
              <svg
                viewBox="0 0 460 460"
                className="absolute inset-0 w-full h-full -z-10 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="230"
                  cy="240"
                  r="205"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 70 370 A 205 205 0 0 1 395 115"
                  stroke="#C9F31D"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="160 35 60 30"
                />
                <circle cx="395" cy="115" r="7" fill="#C9F31D" />
              </svg>

              {/* Nemiraj B Real Portrait */}
              <img
                src="/images/profile_img.jpg"
                alt="Nemiraj B"
                className="relative z-10 w-[86%] max-w-[390px] aspect-square object-cover object-top rounded-full border-4 border-[#131313]/80 shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Right Column: Noxfolio Hero Counter Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-3 order-3"
          >
            <div className="bg-[#070707] border border-white/10 rounded-[16px] px-8 py-9 sm:px-10 sm:py-10 lg:max-w-[270px] lg:ml-auto">
              {counters.map((counter, idx) => (
                <div
                  key={counter.label}
                  className={
                    idx !== counters.length - 1
                      ? 'pb-6 mb-6 border-b border-white/10'
                      : ''
                  }
                >
                  <div
                    className="text-[40px] leading-none font-medium text-[#C9F31D] mb-2"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    <CountUp end={counter.value} suffix={counter.suffix} duration={2.2} />
                  </div>
                  <span className="block text-[15px] text-white/65">{counter.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
