import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import BgLines from '../components/ui/BgLines';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="services" className="relative py-24 lg:py-32 bg-[#131313]">
      <BgLines />

      <div ref={ref} className="nox-container relative z-10">
        {/* Centered Noxfolio Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="block text-base font-medium text-white/65 mb-3">Popular Services</span>
          <h2
            className="text-3xl sm:text-4xl lg:text-[45px] font-medium leading-[1.2] text-white"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            My <span className="text-[#C9F31D]">Special Service</span> For your Business
            Development
          </h2>
        </motion.div>

        {/* Noxfolio 2-Column Numbered Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group bg-[#1F1F1F] border border-white/10 hover:border-[#C9F31D] rounded-[15px] px-6 sm:px-10 py-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 transition-all duration-300"
            >
              <div
                className="text-2xl font-medium text-white flex-shrink-0"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {service.number}.
              </div>

              <div className="flex-1">
                <h4
                  className="text-xl sm:text-2xl font-medium text-white mb-2 group-hover:text-[#C9F31D] transition-colors"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {service.title}
                </h4>
                <p className="text-white/65 text-[15px] leading-relaxed">{service.description}</p>
              </div>

              <a
                href="#contact"
                aria-label={`Inquire about ${service.title}`}
                className="details-btn self-start sm:self-center"
              >
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
