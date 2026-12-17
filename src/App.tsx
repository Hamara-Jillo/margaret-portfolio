import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './sections/Hero';
import About from './sections/About';
import Timeline from './sections/Timeline';
import Ministry from './sections/Ministry';
import Skills from './sections/Skills';
import Testimonials from './sections/Testimonials';
import Speaking from './sections/Speaking';
import Footer from './sections/Footer';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const onLoad = () => ScrollTrigger.refresh();

      if (document.readyState === 'complete') onLoad();
      else window.addEventListener('load', onLoad);

      return () => window.removeEventListener('load', onLoad);
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="relative overflow-x-hidden">
      <CustomCursor />
      <Navigation />
      <main className="relative">
        <Hero />
        <About />
        <Timeline />
        <Ministry />
        <Skills />
        <Speaking />
        <Testimonials />
        <Footer />
      </main>
    </div>
  );
}

export default App;
