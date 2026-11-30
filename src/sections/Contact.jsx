import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import toast from 'react-hot-toast';
import { Check, User, Mail, Phone, FileText, ChevronRight } from 'lucide-react';
import emailjs from '@emailjs/browser';
import BgLines from '../components/ui/BgLines';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const highlights = [
    '1+ Years Of Experience',
    'Full Stack & Backend Developer',
    'AI Module & App Design',
    'Custom Web Design Support',
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        formData,
        'YOUR_PUBLIC_KEY'
      );
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      toast.error('Message service not configured yet — email Nemiraj directly at yuvanemiraj@gmail.com.');
      console.error('EmailJS error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#131313]">
      <BgLines />

      <div ref={ref} className="nox-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Left Column: Title + Noxfolio Lime Check Circle List */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <span className="block text-base font-medium text-white/65 mb-3">Get In Touch</span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.2] text-white mb-5"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Let&apos;s Talk For your <span className="text-[#C9F31D]">Next Projects</span>
            </h2>
            <p className="text-white/65 text-base leading-[1.8] mb-9">
              I&apos;m currently available to take on new projects, so feel free to send me a
              message about anything that you want me to work on. You can contact anytime.
            </p>

            {/* Noxfolio .list-style-two with solid lime circular checks */}
            <ul className="space-y-5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 text-white/80 text-lg font-medium"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  <span className="w-8 h-8 rounded-full bg-[#C9F31D] text-[#070707] flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4" strokeWidth={2.75} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Noxfolio Form Style One */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-8"
          >
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-base font-medium text-white mb-3"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Full Name"
                      className="w-full py-4 pl-6 pr-12 rounded-[14px] bg-[#1F1F1F] border border-white/10 text-white placeholder:text-white/25 focus:bg-[#070707] focus:border-[#C9F31D] focus:outline-none transition-colors"
                    />
                    <User className="w-4 h-4 text-white/25 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-base font-medium text-white mb-3"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="yuvanemiraj@gmail.com"
                      className="w-full py-4 pl-6 pr-12 rounded-[14px] bg-[#1F1F1F] border border-white/10 text-white placeholder:text-white/25 focus:bg-[#070707] focus:border-[#C9F31D] focus:outline-none transition-colors"
                    />
                    <Mail className="w-4 h-4 text-white/25 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-base font-medium text-white mb-3"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 7975245016"
                      className="w-full py-4 pl-6 pr-12 rounded-[14px] bg-[#1F1F1F] border border-white/10 text-white placeholder:text-white/25 focus:bg-[#070707] focus:border-[#C9F31D] focus:outline-none transition-colors"
                    />
                    <Phone className="w-4 h-4 text-white/25 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-base font-medium text-white mb-3"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Subject
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="Project Inquiry"
                      className="w-full py-4 pl-6 pr-12 rounded-[14px] bg-[#1F1F1F] border border-white/10 text-white placeholder:text-white/25 focus:bg-[#070707] focus:border-[#C9F31D] focus:outline-none transition-colors"
                    />
                    <FileText className="w-4 h-4 text-white/25 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-base font-medium text-white mb-3"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Write message"
                  className="w-full py-4 px-6 rounded-[14px] bg-[#1F1F1F] border border-white/10 text-white placeholder:text-white/25 focus:bg-[#070707] focus:border-[#C9F31D] focus:outline-none transition-colors resize-none"
                />
              </div>

              <div>
                <button type="submit" disabled={isLoading} className="theme-btn">
                  {isLoading ? 'Sending...' : 'Send Us Message'} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
