import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  category: 'professional' | 'ministry';
  rating: number;
}

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      quote:
        "Dr. Margaret Lubaale's leadership at HENNET has been transformative. Her ability to unite diverse stakeholders around health policy goals is unmatched. She doesn't just manage—she inspires action.",
      author: 'Dr. James Mwangi',
      role: 'Director of Health',
      organization: 'Ministry of Health, Kenya',
      category: 'professional',
      rating: 5,
    },
    {
      id: '2',
      quote:
        'When Evangelist Margaret prayed for me during Sunday Prayer Hour, I experienced a miracle healing that doctors could not explain. Her mantle for healing is truly anointed.',
      author: 'Carol Mutinda',
      role: 'Prayer Partner',
      organization: 'Share The Love Center',
      category: 'ministry',
      rating: 5,
    },
    {
      id: '3',
      quote:
        "Working with Dr. Margaret Lubaale on the CAAP initiative showed me what true advocacy looks like. She combines data-driven policy work with genuine compassion for communities.",
      author: 'Dr. Helen Opoku',
      role: 'Regional Advisor',
      organization: 'PMNCH, WHO',
      category: 'professional',
      rating: 5,
    },
    {
      id: '4',
      quote:
        'Her worship leading carries a weight of glory that ushers in the presence of God. Every time she ministers, lives are changed and chains are broken.',
      author: 'Pastor David Ochieng',
      role: 'Senior Pastor',
      organization: 'Nairobi Revival Center',
      category: 'ministry',
      rating: 5,
    },
    {
      id: '5',
      quote:
        "Dr. Margaret Lubaale's strategic vision helped our organization secure critical funding and expand our reach to 15 new counties. Her mentorship has shaped a generation of health leaders.",
      author: 'Grace Wanjiku',
      role: 'Executive Director',
      organization: 'Community Health Partners',
      category: 'professional',
      rating: 5,
    },
    {
      id: '6',
      quote:
        'The WOLAP Summit where Dr. Margaret spoke was life-changing for hundreds of women. Her message of purpose and leadership resonated deeply with everyone present.',
      author: 'Rev. Eva C.W.',
      role: 'Founder',
      organization: 'Women of Love and Prayer (WOLAP)',
      category: 'ministry',
      rating: 5,
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const carousel = carouselRef.current;

    if (!section || !heading || !carousel) return;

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

      // Carousel animation
      gsap.fromTo(
        carousel,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: carousel,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        goToNext();
      }
    }, 6000);

    return () => clearInterval(interval);
  }, [currentIndex, isAnimating]);

  const goToNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToPrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-off-white overflow-hidden"
    >
      {/* Background Quote */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <Quote className="w-[40vw] h-[40vw] text-teal/[0.03]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold" />
            <span className="text-sm font-medium text-gold uppercase tracking-widest">
              Testimonials
            </span>
            <div className="w-12 h-px bg-gold" />
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-4">
            Words of <span className="text-teal">Impact</span>
          </h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto">
            From boardrooms to sanctuaries, hear from those whose lives and 
            organizations have been transformed.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div ref={carouselRef} className="relative">
          {/* Main Card */}
          <div className="relative bg-white rounded-3xl shadow-xl p-8 lg:p-12 min-h-[400px] flex flex-col justify-center">
            {/* Quote Icon */}
            <div className="absolute top-8 left-8">
              <Quote className="w-12 h-12 text-gold/20" />
            </div>

            {/* Category Badge */}
            <div className="absolute top-8 right-8">
              <span
                className={`px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider ${
                  currentTestimonial.category === 'professional'
                    ? 'bg-teal/10 text-teal'
                    : 'bg-gold/10 text-gold'
                }`}
              >
                {currentTestimonial.category}
              </span>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center pt-8">
              {/* Rating */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-gold fill-gold"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-playfair text-xl lg:text-2xl text-charcoal leading-relaxed mb-8 max-w-3xl mx-auto transition-opacity duration-500">
                "{currentTestimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="transition-opacity duration-500">
                <p className="font-semibold text-charcoal text-lg">
                  {currentTestimonial.author}
                </p>
                <p className="text-teal font-medium">{currentTestimonial.role}</p>
                <p className="text-charcoal/60 text-sm">
                  {currentTestimonial.organization}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-teal text-teal hover:bg-teal hover:text-white"
              onClick={goToPrev}
              disabled={isAnimating}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-teal w-8'
                      : 'bg-teal/30 hover:bg-teal/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-teal text-teal hover:bg-teal hover:text-white"
              onClick={goToNext}
              disabled={isAnimating}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: '500+', label: 'Speaking Engagements' },
            { value: '50+', label: 'Organizations Served' },
            { value: '10K+', label: 'Lives Impacted' },
            { value: '100%', label: 'Recommendation Rate' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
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

export default Testimonials;
