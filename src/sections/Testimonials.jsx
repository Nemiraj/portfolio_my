import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import BgLines from '../components/ui/BgLines';

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % testimonials.length);
  };

  const visibleTestimonials = [
    testimonials[startIndex],
    testimonials[(startIndex + 1) % testimonials.length],
  ];

  return (
    <section id="testimonials" className="relative py-6 px-3 sm:px-6 bg-[#131313]">
      <BgLines />

      <div ref={ref} className="for-bgc-black relative z-10 py-20 lg:py-28 px-4 sm:px-8 border border-white/5">
        <div className="nox-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
            {/* Left Column: Title + Slider Arrows */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4"
            >
              <span className="block text-base font-medium text-white/65 mb-3">
                Clients Testimonials
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.2] text-white mb-5"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                I&apos;ve 5+ Clients <span className="text-[#C9F31D]">Feedback</span>
              </h2>
              <p className="text-white/65 text-base leading-[1.8] mb-9">
                Real feedback from collaborators and clients across web development, backend APIs,
                and UI design engagements.
              </p>

              {/* Noxfolio Circular Slider Arrows */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-12 h-12 rounded-full bg-transparent border border-white/15 text-white hover:bg-[#C9F31D] hover:border-[#C9F31D] hover:text-[#070707] flex items-center justify-center transition-all duration-300 cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-12 h-12 rounded-full bg-transparent border border-white/15 text-white hover:bg-[#C9F31D] hover:border-[#C9F31D] hover:text-[#070707] flex items-center justify-center transition-all duration-300 cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            {/* Right Column: 2 Noxfolio Testimonial Cards */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                {visibleTestimonials.map((testimonial, index) => (
                  <motion.div
                    key={`${testimonial.id}-${startIndex}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="group bg-[#070707] hover:bg-[#131313] border border-white/10 rounded-[16px] px-7 sm:px-10 py-11 text-center transition-all duration-300"
                  >
                    {/* Author Initials Circle + Overlapping Quote Circle */}
                    <div className="relative inline-flex items-center justify-center mb-8">
                      <span className="absolute -left-10 top-1 w-12 h-12 rounded-full bg-[#1F1F1F] text-[#C9F31D] group-hover:bg-[#C9F31D] group-hover:text-[#070707] flex items-center justify-center transition-all duration-300">
                        <Quote className="w-5 h-5" />
                      </span>
                      <div
                        className="w-16 h-16 rounded-full bg-[#1F1F1F] border border-white/15 flex items-center justify-center text-white text-xl font-bold"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {testimonial.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                    </div>

                    <p className="text-white/65 text-base leading-[1.8] mb-7">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>

                    <div>
                      <h5
                        className="text-xl font-medium text-white mb-1"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {testimonial.name}
                      </h5>
                      <span className="text-sm text-[#C9F31D]">{testimonial.company}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
