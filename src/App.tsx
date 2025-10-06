import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PerfumeSlider from './components/PerfumeSlider';
import About from './components/About';
import Bestsellers from './components/Bestsellers';
import Testimonials from './components/Testimonials';
import ScentQuiz from './components/ScentQuiz';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import FloatingElements from './components/FloatingElements';
import ScrollProgress from './components/ScrollProgress';
import PageLoader from './components/PageLoader';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cartCount] = useState(0);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-ivory dark:bg-charcoal transition-colors duration-300">
        <CustomCursor />
        <FloatingElements />
        <PageLoader />
        <ScrollProgress />
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} cartCount={cartCount} />
        <Hero />
        <PerfumeSlider />
        <About />
        <Bestsellers />
        <Testimonials />
        <ScentQuiz />
        <Newsletter />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
