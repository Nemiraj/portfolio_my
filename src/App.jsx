import { Toaster } from 'react-hot-toast';
import Navigation from './components/ui/Navigation';
import PageLoader from './components/ui/PageLoader';
import SmoothScroll from './components/ui/SmoothScroll';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Services from './sections/Services';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-[#131313] text-white/65 overflow-x-hidden">
      <SmoothScroll />
      <PageLoader />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Services />
        <Skills />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1F1F1F',
            color: '#FFFFFF',
            border: '1px solid rgba(255, 255, 255, 0.12)',
          },
          success: {
            iconTheme: {
              primary: '#C9F31D',
              secondary: '#070707',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#FFFFFF',
            },
          },
        }}
      />
    </div>
  );
};

export default App;
