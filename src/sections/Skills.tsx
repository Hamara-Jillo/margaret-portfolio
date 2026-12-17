import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Briefcase,
  Users,
  TrendingUp,
  FileText,
  Globe,
  Heart,
  Music,
  HandHeart,
  BookOpen,
  Mic,
  Target,
  Shield,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  icon: React.ElementType;
}

interface SkillCategory {
  title: string;
  subtitle: string;
  color: string;
  bgColor: string;
  skills: Skill[];
}

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const leftColumnRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);

  const skillCategories: SkillCategory[] = [
    {
      title: 'Policy & Leadership',
      subtitle: 'Professional Expertise',
      color: 'teal',
      bgColor: 'bg-teal/5',
      skills: [
        { name: 'Strategic Planning', icon: Target },
        { name: 'Policy Advocacy', icon: FileText },
        { name: 'Health Systems', icon: Globe },
        { name: 'NGO Management', icon: Briefcase },
        { name: 'Stakeholder Engagement', icon: Users },
        { name: 'Program Development', icon: TrendingUp },
        { name: 'Grant Writing', icon: FileText },
        { name: 'Capacity Building', icon: Users },
      ],
    },
    {
      title: 'Ministry & Anointing',
      subtitle: 'Spiritual Gifts',
      color: 'gold',
      bgColor: 'bg-gold/5',
      skills: [
        { name: 'Evangelism', icon: Mic },
        { name: 'Worship Leading', icon: Music },
        { name: 'Prayer Ministry', icon: HandHeart },
        { name: 'Healing', icon: Heart },
        { name: 'Bible Teaching', icon: BookOpen },
        { name: 'Spiritual Counseling', icon: Users },
        { name: 'Revival Fire', icon: Target },
        { name: 'Intercession', icon: Shield },
      ],
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const leftColumn = leftColumnRef.current;
    const rightColumn = rightColumnRef.current;

    if (!section || !heading || !leftColumn || !rightColumn) return;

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

      // Left column pills stagger
      const leftPills = leftColumn.querySelectorAll('.skill-pill');
      leftPills.forEach((pill, index) => {
        gsap.fromTo(
          pill,
          { x: -50, opacity: 0, scale: 0.8 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            delay: index * 0.08,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: leftColumn,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Right column pills stagger
      const rightPills = rightColumn.querySelectorAll('.skill-pill');
      rightPills.forEach((pill, index) => {
        gsap.fromTo(
          pill,
          { x: 50, opacity: 0, scale: 0.8 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            delay: index * 0.08,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: rightColumn,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-off-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-teal/[0.02]" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/[0.02]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold" />
            <span className="text-sm font-medium text-gold uppercase tracking-widest">
              Expertise
            </span>
            <div className="w-12 h-px bg-gold" />
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-4">
            Skills <span className="text-teal">&</span>{' '}
            <span className="text-gold">Capabilities</span>
          </h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto">
            A unique blend of professional excellence and spiritual gifting, 
            developed over two decades of service in both spheres.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Policy */}
          <div ref={leftColumnRef}>
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-teal/10 h-full">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-teal rounded-xl flex items-center justify-center">
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-bold text-charcoal">
                    {skillCategories[0].title}
                  </h3>
                  <p className="text-teal text-sm">
                    {skillCategories[0].subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {skillCategories[0].skills.map((skill, index) => (
                  <div
                    key={index}
                    className="skill-pill group flex items-center gap-2 px-4 py-3 bg-teal/5 rounded-xl border border-teal/10 hover:bg-teal hover:border-teal transition-all cursor-default"
                  >
                    <skill.icon className="w-4 h-4 text-teal group-hover:text-white transition-colors" />
                    <span className="text-sm font-medium text-charcoal group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Highlight */}
              <div className="mt-8 pt-6 border-t border-teal/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal/10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal">
                      Key Achievement
                    </p>
                    <p className="text-xs text-charcoal/60">
                      Led HENNET to win NGO Partnership of the Year Award
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Ministry */}
          <div ref={rightColumnRef}>
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-gold/10 h-full">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-gold rounded-xl flex items-center justify-center">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-bold text-charcoal">
                    {skillCategories[1].title}
                  </h3>
                  <p className="text-gold text-sm">
                    {skillCategories[1].subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {skillCategories[1].skills.map((skill, index) => (
                  <div
                    key={index}
                    className="skill-pill group flex items-center gap-2 px-4 py-3 bg-gold/5 rounded-xl border border-gold/10 hover:bg-gold hover:border-gold transition-all cursor-default"
                  >
                    <skill.icon className="w-4 h-4 text-gold group-hover:text-white transition-colors" />
                    <span className="text-sm font-medium text-charcoal group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Highlight */}
              <div className="mt-8 pt-6 border-t border-gold/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal">
                      Ministry Impact
                    </p>
                    <p className="text-xs text-charcoal/60">
                      Sunday Prayer Hour reaches thousands weekly across Kenya
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Statement */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white rounded-full shadow-lg border border-teal/10">
            <div className="w-3 h-3 bg-teal rounded-full animate-pulse" />
            <p className="text-charcoal font-medium">
              Both callings serve one purpose:{' '}
              <span className="text-gold font-semibold">Healing Nations</span>
            </p>
            <div className="w-3 h-3 bg-gold rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
