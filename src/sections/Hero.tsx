import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Calendar, Heart } from 'lucide-react';

const base = import.meta.env.BASE_URL;
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subheadingRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  
  const policyWordRef = useRef<HTMLSpanElement>(null);
  const policyCaptionRef = useRef<HTMLSpanElement>(null);
  const prayerWordRef = useRef<HTMLSpanElement>(null);
  const prayerCaptionRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    const heading = headingRef.current;
    const subheading = subheadingRef.current;
    const tagline = taglineRef.current;
    const buttons = buttonsRef.current;
    const scrollIndicator = scrollIndicatorRef.current;

    if (!section || !leftPanel || !rightPanel || !heading || !subheading || !tagline || !buttons || !scrollIndicator) return;

    const ctx = gsap.context(() => {
      // 1. Initial state: Hide everything immediately to prevent flash
      gsap.set([leftPanel, rightPanel], { opacity: 0 });
      gsap.set([policyWordRef.current, policyCaptionRef.current, prayerWordRef.current, prayerCaptionRef.current], { opacity: 0 });

      // Initial load animation
      const loadTl = gsap.timeline({ delay: 0.3 });
      loadTl
        .fromTo(leftPanel, { x: '-100%', opacity: 0 }, { x: '0%', opacity: 1, duration: 1.2, ease: 'power3.out' })
        .fromTo(rightPanel, { x: '100%', opacity: 0 }, { x: '0%', opacity: 1, duration: 1.2, ease: 'power3.out' }, '<')
        .fromTo(subheading.querySelectorAll('.char'), { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: 'power3.out' }, '-=0.6')
        .fromTo(heading.querySelectorAll('.word'), { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.4')
        .fromTo(tagline, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.3')
        .fromTo(buttons.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power2.out' }, '-=0.3')
        .fromTo(scrollIndicator, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.2');

      // Scroll-triggered merge animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 1,
          onLeaveBack: () => {
            gsap.set(leftPanel, { width: '50%', opacity: 1 });
            gsap.set(rightPanel, { width: '50%', opacity: 1 });
            gsap.set(heading, { opacity: 1, y: 0 });
            gsap.set(subheading, { opacity: 1, y: 0 });
            gsap.set(tagline, { opacity: 1, y: 0 });
            gsap.set(buttons, { opacity: 1, y: 0 });
            gsap.set([policyWordRef.current, policyCaptionRef.current, prayerWordRef.current, prayerCaptionRef.current], { opacity: 0 });
          },
        },
      });

      scrollTl
        .fromTo(
          leftPanel,
          { width: '50%', opacity: 1 },
          { width: '0%', opacity: 0.3, ease: 'power2.inOut' }
        )
        .to(rightPanel, { width: '100%', ease: 'power2.inOut' }, '<')
        .to(
          [policyWordRef.current, policyCaptionRef.current, prayerWordRef.current, prayerCaptionRef.current],
          { opacity: 1, duration: 1, ease: 'power2.inOut' },
          '<'
        )
        .to(heading, { opacity: 0, y: -50, ease: 'power2.in' }, '<0.2')
        .to(subheading, { opacity: 0, y: -30, ease: 'power2.in' }, '<')
        .to(tagline, { opacity: 0, ease: 'power2.in' }, '<')
        .to(buttons, { opacity: 0, y: 30, ease: 'power2.in' }, '<')
        .to(scrollIndicator, { opacity: 0 }, '<');
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" ref={sectionRef} className="relative h-screen w-full overflow-hidden">
      {/* Split Panels */}
      <div className="absolute inset-0 flex z-0">
        {/* Left Panel - Policy/Corporate */}
        <div
          ref={leftPanelRef}
          className="hero-split-left relative w-1/2 h-full bg-white overflow-hidden"
        >
          <div className="absolute inset-0">
            <img src={`${base}speaking.jpg`} alt="Professional speaking" className="w-full h-full object-cover opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/30 to-transparent" />
          </div>
          <div className="relative h-full flex flex-col justify-center items-end pr-8 lg:pr-16">
            <span ref={policyWordRef} className="font-playfair text-5xl sm:text-6xl lg:text-8xl font-bold text-teal tracking-tight hero-decorative">
              POLICY
            </span>
            <span ref={policyCaptionRef} className="mt-2 text-sm lg:text-base text-teal font-medium tracking-widest uppercase hero-decorative">
              Health Leadership
            </span>
          </div>
        </div>

        {/* Right Panel - Prayer/Ministry */}
        <div
          ref={rightPanelRef}
          className="hero-split-right relative w-1/2 h-full bg-teal overflow-hidden"
        >
          <div className="absolute inset-0">
            <img src={`${base}/ministry.jpg`} alt="Ministry" className="w-full h-full object-cover opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-l from-teal via-teal/80 to-transparent" />
          </div>
          <div className="relative h-full flex flex-col justify-center items-start pl-24 lg:pl-16">
            <span ref={prayerWordRef} className="font-playfair text-5xl sm:text-6xl lg:text-8xl font-bold text-white tracking-tight hero-decorative">
              PRAYER
            </span>
            <span ref={prayerCaptionRef} className="mt-2 text-sm lg:text-base text-white font-medium tracking-widest uppercase hero-decorative">
              Revival & Worship
            </span>
          </div>
        </div>
      </div>

      {/* Center Divider Line */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-3/4 bg-gold/50 hidden lg:block z-0" />

      {/* Center Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
        <div ref={subheadingRef} className="overflow-hidden mb-4">
          <p className="font-inter text-xs sm:text-sm tracking-[0.3em] uppercase text-charcoal font-medium drop-shadow-[0_0_3px_rgba(255,255,255,0.9)]">
            {'Dr. Margaret Lubaale'.split('').map((char, i) => (
              <span key={i} className="char inline-block">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </p>
        </div>
        <div ref={headingRef} className="text-center px-4">
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-7xl font-bold text-charcoal mb-2">
            <span className="word inline-block">Healing</span>{' '}
            <span className="word inline-block text-gold">Nations</span>
          </h1>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-7xl font-bold text-charcoal">
            <span className="word inline-block">Through</span>{' '}
            <span className="word inline-block text-gold">Faith</span>
          </h1>
        </div>
        <p ref={taglineRef} className="mt-6 text-center text-sm sm:text-base text-charcoal/70 max-w-md px-4">
          Executive Director – HENNET | Revivalist Evangelist | Worship Leader
        </p>
        <div ref={buttonsRef} className="mt-8 flex flex-col sm:flex-row gap-4 pointer-events-auto">
          <a href="#footer" onClick={(e) => { e.preventDefault(); document.querySelector('#footer')?.scrollIntoView({ behavior: 'smooth' }); }} className="group flex items-center gap-2 px-6 py-3 bg-teal text-white rounded-full font-medium hover:bg-teal-600 transition-all hover:shadow-lg">
            <Calendar size={18} /> <span>Book Engagement</span>
          </a>
          <a href="#ministry" onClick={(e) => { e.preventDefault(); document.querySelector('#ministry')?.scrollIntoView({ behavior: 'smooth' }); }} className="group flex items-center gap-2 px-6 py-3 bg-gold text-white rounded-full font-medium hover:bg-gold-600 transition-all hover:shadow-glow">
            <Heart size={18} /> <span>Partner in Ministry</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div ref={scrollIndicatorRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer pointer-events-auto z-10" onClick={scrollToAbout}>
        <span className="text-xs text-charcoal/50 tracking-widest uppercase">Scroll</span>
        <ChevronDown size={24} className="text-gold animate-bounce-subtle" />
      </div>
    </section>
  );
};

export default Hero;