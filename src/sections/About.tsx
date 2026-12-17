import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Award, Users, Globe } from 'lucide-react';
const base = import.meta.env.BASE_URL;

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scriptureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const stats = statsRef.current;
    const scripture = scriptureRef.current;

    if (!section || !image || !content || !stats || !scripture) return;

    const ctx = gsap.context(() => {
      // Image reveal animation
      gsap.fromTo(
        image,
        { scale: 0.8, opacity: 0, rotation: -5 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Content fade up
      gsap.fromTo(
        content.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats counter animation
      const statNumbers = stats.querySelectorAll('.stat-number');
      statNumbers.forEach((stat) => {
        const target = parseInt(stat.getAttribute('data-target') || '0');
        gsap.fromTo(
          stat,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: stats,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Scripture fade in
      gsap.fromTo(
        scripture,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: scripture,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Award, value: 20, suffix: '+', label: 'Years Experience' },
    { icon: Users, value: 120, suffix: '+', label: 'HENNET Members' },
    { icon: Globe, value: 47, suffix: '', label: 'Counties Reached' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-off-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #0B4F6C 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div ref={imageRef} className="relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
              {/* Main Image */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={`${base}profile.jpg`}
                  alt="Dr. Margaret Lubaale"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-gold rounded-full opacity-50" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-teal/10 rounded-full" />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 right-8 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-xs text-charcoal/60 uppercase tracking-wider">Recognized</p>
                  <p className="text-sm font-semibold text-teal">Health Advocacy Champion</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div ref={contentRef}>
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gold" />
              <span className="text-sm font-medium text-gold uppercase tracking-widest">
                The Calling
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-6">
              Two Worlds,{' '}
              <span className="text-teal">One Purpose</span>
            </h2>

            {/* Bio Text */}
            <div className="space-y-4 text-charcoal/70 leading-relaxed">
              <p>
                For over <strong className="text-teal">20 years</strong>, I have stood at the 
                intersection of public health and church ministry. As the{' '}
                <strong>Executive Director of HENNET</strong> (Health NGOs Network), I lead 
                Kenya's foremost health coalition, uniting 120+ member organizations across 
                all 47 counties to transform healthcare systems and advocate for equitable 
                health policies.
              </p>
              <p>
                Simultaneously, as a <strong className="text-gold">Revivalist Evangelist </strong> 
                and worship leader, I carry the fire of healing and prayer through{' '}
                <strong>Share The Love Center</strong>. My walk as a WOLAP <i>(woman of love and prayer)</i> has become 
                a beacon of hope, where lives are transformed through the power of faith 
                and intercession.
              </p>
              <p>
                My journey has been marked by a relentless pursuit of excellence—whether 
                negotiating with parliament for health financing or laying hands in prayer 
                for divine healing. Both callings serve one mission:{' '}
                <em className="text-teal font-medium">healing nations</em>.
              </p>
            </div>

            {/* Key Attributes */}
            <div className="mt-8 flex flex-wrap gap-3">
              {['Strategic Leadership', 'Policy Advocacy', 'Healing Ministry', 'Worship'].map(
                (attr) => (
                  <span
                    key={attr}
                    className="px-4 py-2 bg-white rounded-full text-sm font-medium text-teal shadow-sm border border-teal/10"
                  >
                    {attr}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div
          ref={statsRef}
          className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-teal/10 rounded-xl mb-4">
                <stat.icon className="w-7 h-7 text-teal" />
              </div>
              <div className="font-playfair text-4xl lg:text-5xl font-bold text-charcoal mb-1">
                <span className="stat-number" data-target={stat.value}>
                  0
                </span>
                {stat.suffix}
              </div>
              <p className="text-sm text-charcoal/60">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Scripture Quote */}
        <div
          ref={scriptureRef}
          className="mt-20 max-w-2xl mx-auto text-center"
        >
          <div className="relative inline-block">
            <Quote className="absolute -top-6 -left-8 w-12 h-12 text-gold/20" />
            <blockquote className="font-playfair text-xl lg:text-2xl italic text-charcoal/80 leading-relaxed">
              "For I know the plans I have for you," declares the Lord, 
              "plans to prosper you and not to harm you, plans to give you 
              hope and a future."
            </blockquote>
            <cite className="block mt-4 text-gold font-medium not-italic">
              — Jeremiah 29:11
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
