import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin, FaInstagram as Instagram } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { socials } from '../../data/socials';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [appointment, setAppointment] = useState({ name: '', email: '', message: '' });

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Resume', href: '#experience' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = navLinks.map((link) => link.href.substring(1));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    toast.success('Appointment request noted! You can also reach Nemiraj at yuvanemiraj@gmail.com.');
    setAppointment({ name: '', email: '', message: '' });
    setIsSidebarOpen(false);
  };

  const getSocialIcon = (iconName) => {
    switch (iconName) {
      case 'github':
        return Github;
      case 'linkedin':
        return Linkedin;
      case 'instagram':
        return Instagram;
      default:
        return Mail;
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#131313]/95 backdrop-blur-md border-b border-white/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="nox-container-wide">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="flex items-center gap-3 group"
            >
              <img
                src="/images/logo.svg"
                alt="NB Logo"
                className="w-10 h-10 rounded-full object-cover border border-white/15 group-hover:border-[#C9F31D] transition-colors"
              />
              <span
                className="text-2xl font-bold text-white tracking-tight"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Nemiraj<span className="text-[#C9F31D]">.</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-9">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className={`relative text-[15px] font-medium capitalize transition-colors ${
                      isActive ? 'text-[#C9F31D]' : 'text-white/80 hover:text-[#C9F31D]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="noxActiveNav"
                        className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#C9F31D]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Sidebar Toggler & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-11 h-11 rounded-full bg-[#1F1F1F] border border-white/10 text-white flex items-center justify-center hover:border-[#C9F31D] transition-colors cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              {/* Noxfolio signature circular lime sidebar toggler */}
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="w-12 h-12 rounded-full bg-[#C9F31D] text-[#070707] flex flex-col items-center justify-center gap-1.5 hover:bg-[#d8ff3c] transition-all cursor-pointer"
                aria-label="Open Appointment Sidebar"
              >
                <span className="w-5 h-[2px] bg-[#070707] rounded-full" />
                <span className="w-3.5 h-[2px] bg-[#070707] rounded-full self-end mr-3.5" />
                <span className="w-5 h-[2px] bg-[#070707] rounded-full" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#070707] border-t border-white/10 overflow-hidden mt-3"
            >
              <div className="nox-container-wide py-5 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className={`py-2 text-base font-medium border-b border-white/5 transition-colors ${
                      activeSection === link.href.substring(1)
                        ? 'text-[#C9F31D]'
                        : 'text-white/80 hover:text-[#C9F31D]'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Noxfolio Hidden Right Appointment Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/75 z-[60]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[360px] bg-[#1F1F1F] border-l border-white/10 z-[70] p-8 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h4
                    className="text-2xl font-bold text-white"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Get Appointment
                  </h4>
                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    className="w-10 h-10 rounded-full bg-[#131313] border border-white/10 text-white hover:bg-[#C9F31D] hover:text-[#070707] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Close Sidebar"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleAppointmentSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Name"
                    value={appointment.name}
                    onChange={(e) => setAppointment({ ...appointment, name: e.target.value })}
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-[#131313] border border-white/10 text-white placeholder:text-white/40 focus:border-[#C9F31D] focus:outline-none transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={appointment.email}
                    onChange={(e) => setAppointment({ ...appointment, email: e.target.value })}
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-[#131313] border border-white/10 text-white placeholder:text-white/40 focus:border-[#C9F31D] focus:outline-none transition-colors"
                  />
                  <textarea
                    rows={5}
                    placeholder="Message"
                    value={appointment.message}
                    onChange={(e) => setAppointment({ ...appointment, message: e.target.value })}
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-[#131313] border border-white/10 text-white placeholder:text-white/40 focus:border-[#C9F31D] focus:outline-none transition-colors resize-none"
                  />
                  <button type="submit" className="theme-btn w-full">
                    Submit Now <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              <div className="pt-8 border-t border-white/10 mt-8">
                <p className="text-sm text-white/50 mb-4 text-center">Connect with Nemiraj B</p>
                <div className="flex items-center justify-center gap-3">
                  {socials.map((social) => {
                    const Icon = getSocialIcon(social.icon);
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="w-10 h-10 rounded-full bg-[#070707] text-white/70 hover:bg-[#C9F31D] hover:text-[#070707] flex items-center justify-center transition-colors"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
