import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Award, Users, TrendingUp, Heart, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TimelineEvent {
  year: string;
  title: string;
  organization: string;
  description: string;
  icon: React.ElementType;
  achievements: string[];
}

const Timeline = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const events: TimelineEvent[] = [
    {
      year: '2020',
      title: 'Executive Director',
      organization: 'Health NGOs Network (HENNET)',
      description:
        'Leading Kenya\'s premier health coalition with 120+ member organizations across all 47 counties.',
      icon: Users,
      achievements: [
        'Won NGO Partnership of the Year Award',
        'Led CAAP initiative for RMNCAH+N advocacy',
        'GFF CSO Implementer Group Alternate Representative',
      ],
    },
    {
      year: '2018',
      title: 'Senior Program Advisor',
      organization: 'Winrock International',
      description:
        'Provided strategic leadership for large-scale health and community development programs.',
      icon: TrendingUp,
      achievements: [
        'Managed multi-million dollar portfolios',
        'Strengthened health systems in 10+ counties',
        'Built partnerships with government stakeholders',
      ],
    },
    {
      year: '2015',
      title: 'Country Director',
      organization: 'ChildFund International',
      description:
        'Oversaw comprehensive child protection, education, and health programs nationwide.',
      icon: Heart,
      achievements: [
        'Launched adolescent health initiatives',
        'Scaled child protection programs',
        'Mobilized community health workers',
      ],
    },
    {
      year: '2012',
      title: 'Program Manager',
      organization: 'Pathfinder International',
      description:
        'Led reproductive, maternal, newborn, and child health programs with focus on SRHR.',
      icon: Briefcase,
      achievements: [
        'Expanded family planning access',
        'Reduced maternal mortality rates',
        'Trained 500+ healthcare providers',
      ],
    },
    {
      year: '2008',
      title: 'Senior Advisor',
      organization: 'Plan International',
      description:
        'Championed child rights, education, and gender equality programs across Kenya.',
      icon: Globe,
      achievements: [
        'Established youth empowerment centers',
        'Advocated for girls\' education',
        'Built community resilience programs',
      ],
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const timeline = timelineRef.current;
    const progress = progressRef.current;

    if (!section || !heading || !timeline || !progress) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        heading.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Timeline cards stagger animation
      const cards = timeline.querySelectorAll('.timeline-card');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            x: index % 2 === 0 ? -80 : 80,
            opacity: 0,
            rotation: index % 2 === 0 ? -3 : 3,
          },
          {
            x: 0,
            opacity: 1,
            rotation: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Progress line animation
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="font-playfair text-[20vw] font-bold text-teal/[0.03]">
          IMPACT
        </span>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold" />
            <span className="text-sm font-medium text-gold uppercase tracking-widest">
              Professional Journey
            </span>
            <div className="w-12 h-px bg-gold" />
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            Years of{' '}
            <span className="text-teal">Transformative</span> Leadership
          </h2>
          <p className="mt-4 text-charcoal/60 max-w-2xl mx-auto">
            A career dedicated to strengthening health systems, advocating for policy change, 
            and empowering communities across Kenya and beyond.
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-teal/10 -translate-x-1/2 hidden lg:block">
            <div
              ref={progressRef}
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-teal via-gold to-teal origin-top"
              style={{ height: '100%' }}
            />
          </div>

          {/* Timeline Events */}
          <div className="space-y-12 lg:space-y-0">
            {events.map((event, index) => (
              <div
                key={event.year}
                className={`timeline-card relative lg:grid lg:grid-cols-2 lg:gap-8 ${
                  index !== events.length - 1 ? 'lg:pb-16' : ''
                }`}
              >
                {/* Year Badge - Center */}
                <div className="hidden lg:flex absolute left-1/2 top-0 -translate-x-1/2 z-10">
                  <div className="w-16 h-16 bg-teal rounded-full flex items-center justify-center shadow-lg shadow-teal/20">
                    <span className="font-playfair text-lg font-bold text-white">
                      {event.year}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`${
                    index % 2 === 0
                      ? 'lg:pr-20 lg:text-right'
                      : 'lg:col-start-2 lg:pl-20'
                  }`}
                >
                  <div className="bg-off-white rounded-2xl p-6 lg:p-8 hover:shadow-xl transition-shadow duration-300">
                    {/* Mobile Year */}
                    <div className="lg:hidden flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-teal rounded-full flex items-center justify-center">
                        <event.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-playfair text-2xl font-bold text-teal">
                        {event.year}
                      </span>
                    </div>

                    {/* Desktop Icon */}
                    <div
                      className={`hidden lg:flex items-center gap-3 mb-4 ${
                        index % 2 === 0 ? 'justify-end' : ''
                      }`}
                    >
                      <div className="w-12 h-12 bg-teal/10 rounded-xl flex items-center justify-center">
                        <event.icon className="w-6 h-6 text-teal" />
                      </div>
                    </div>

                    <h3 className="font-playfair text-xl font-bold text-charcoal mb-1">
                      {event.title}
                    </h3>
                    <p className="text-gold font-medium mb-3">
                      {event.organization}
                    </p>
                    <p className="text-charcoal/60 text-sm mb-4">
                      {event.description}
                    </p>

                    {/* Achievements */}
                    <ul
                      className={`space-y-2 ${
                        index % 2 === 0 ? 'lg:text-right' : ''
                      }`}
                    >
                      {event.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-2 text-sm text-charcoal/70 ${
                            index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                          }`}
                        >
                          <Award className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                {index % 2 === 0 && <div className="hidden lg:block" />}
              </div>
            ))}
          </div>
        </div>

        {/* Key Highlights */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Organizations Led', value: '5+' },
            { label: 'Counties Impacted', value: '47' },
            { label: 'Programs Managed', value: '50+' },
            { label: 'Lives Touched', value: '1M+' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-teal/5 rounded-xl hover:bg-teal/10 transition-colors"
            >
              <p className="font-playfair text-3xl font-bold text-teal mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-charcoal/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
