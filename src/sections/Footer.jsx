import { useState } from 'react';
import { Mail, MapPin, Phone, ChevronRight, ChevronsUp } from 'lucide-react';
import toast from 'react-hot-toast';
import BgLines from '../components/ui/BgLines';

const Footer = () => {
  const [subscribeEmail, setSubscribeEmail] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!subscribeEmail.trim()) return;
    toast.success('Thanks for subscribing!');
    setSubscribeEmail('');
  };

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Resume', href: '#experience' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/Nemiraj' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/nemiraj' },

    { name: 'WhatsApp', href: 'https://wa.me/917975245016' },
  ];

  return (
    <footer className="relative bg-[#131313]">
      {/* Noxfolio Top Deep Black Wrap */}
      <div className="bg-[#070707] pt-20 pb-16 border-t border-white/10">
        <div className="nox-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Brand Widget */}
            <div className="lg:col-span-3">
              <a href="#hero" className="inline-flex items-center gap-3 mb-5">
                <img
                  src="/images/logo.svg"
                  alt="NB Logo"
                  className="w-10 h-10 rounded-full object-cover border border-white/15"
                />
                <span
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Nemiraj<span className="text-[#C9F31D]">.</span>
                </span>
              </a>
              <p className="text-white/60 text-sm leading-relaxed">
                Backend Developer with experience in APIs, databases, and scalable web applications.
                Passionate about problem-solving and continuous learning.
              </p>
            </div>

            {/* Quick Links & Newsletter */}
            <div className="lg:col-span-6 lg:px-6">
              <div className="mb-10">
                <h6
                  className="text-lg font-medium text-white mb-6"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Quick Link
                </h6>
                <ul className="flex flex-wrap gap-x-8 gap-y-3">
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-white/65 hover:text-[#C9F31D] transition-colors font-medium"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Noxfolio Underline Newsletter Form */}
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row sm:items-center gap-4 max-w-md"
              >
                <div className="flex items-center flex-1 border-b-2 border-white/20 focus-within:border-[#C9F31D] pb-2.5 transition-colors">
                  <Mail className="w-4 h-4 text-[#C9F31D] mr-3 flex-shrink-0" />
                  <input
                    type="email"
                    value={subscribeEmail}
                    onChange={(e) => setSubscribeEmail(e.target.value)}
                    placeholder="Email Address"
                    required
                    className="w-full bg-transparent text-white placeholder:text-white/35 text-sm focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 rounded-[14px] bg-[#C9F31D] text-[#070707] text-sm font-semibold hover:bg-[#d8ff3c] transition-colors flex-shrink-0 cursor-pointer"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Sign Up <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Address / Contact Info Widget */}
            <div className="lg:col-span-3">
              <h6
                className="text-lg font-medium text-white mb-6"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Address
              </h6>
              <ul className="space-y-4 text-base text-white/65">
                <li className="flex items-start gap-4">
                  <MapPin className="w-4 h-4 text-[#C9F31D] mt-1.5 flex-shrink-0" />
                  <span>Davanagere, Karnataka, India</span>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="w-4 h-4 text-[#C9F31D] mt-1.5 flex-shrink-0" />
                  <a
                    href="mailto:yuvanemiraj@gmail.com"
                    className="hover:text-white transition-colors break-all"
                  >
                    yuvanemiraj@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="w-4 h-4 text-[#C9F31D] mt-1.5 flex-shrink-0" />
                  <a href="tel:+917975245016" className="hover:text-white transition-colors">
                    +91 7975245016
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Noxfolio Bottom Bar + Floating Centered Scroll-Top Lime Square */}
      <div className="relative py-8 bg-[#131313]">
        <BgLines />

        {/* Signature floating scroll-top square */}
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-[14px] bg-[#C9F31D] text-[#070707] hover:bg-[#d8ff3c] flex items-center justify-center shadow-lg transition-all hover:-translate-y-1 z-20 cursor-pointer"
        >
          <ChevronsUp className="w-6 h-6" />
        </button>

        <div className="nox-container relative z-10 pt-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white">
              Copyright @{new Date().getFullYear()},{' '}
              <a href="#hero" className="text-[#C9F31D] hover:underline">
                Nemiraj B
              </a>{' '}
              All Rights Reserved
            </p>

            <ul className="flex flex-wrap items-center gap-7 text-sm">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/65 hover:text-white transition-colors"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
