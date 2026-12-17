import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin, Mic, Users, Building2, Church, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
const base = import.meta.env.BASE_URL;
gsap.registerPlugin(ScrollTrigger);

type EventType = 'all' | 'corporate' | 'church' | 'women';

interface SpeakingEvent {
  id: string;
  title: string;
  type: 'corporate' | 'church' | 'women';
  date: string;
  location: string;
  description: string;
  image: string;
  isUpcoming: boolean;
}

const Speaking = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const eventsRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<EventType>('all');

  const events: SpeakingEvent[] = [
    {
      id: '1',
      title: 'RMNCAH+N High-Level Policy Dialogue',
      type: 'corporate',
      date: 'October 2025',
      location: 'Nairobi, Kenya',
      description:
        'Opening remarks on reproductive, maternal, newborn, child, and adolescent health policy priorities for Kenya.',
      image: `${base}hennet-meeting.jpg`,
      isUpcoming: false,
    },
    {
      id: '2',
      title: 'Women of Love and Prayer Summit 2025',
      type: 'women',
      date: 'October 4, 2025',
      location: 'Novotel Hotel, Nairobi',
      description:
        'Keynote address on women as midwives of national transformation, leadership, and purpose-driven living.',
      image: `${base}worship.jpg`,
      isUpcoming: true,
    },
    {
      id: '3',
      title: 'Sunday Prayer Hour Revival',
      type: 'church',
      date: 'Every Sunday',
      location: 'Live on Facebook & YouTube',
      description:
        'Weekly prayer gathering focusing on healing, deliverance, and spiritual breakthrough.',
      image: `${base}preaching.jpg`,
      isUpcoming: true,
    },
    {
      id: '4',
      title: 'Global Health Leadership Forum',
      type: 'corporate',
      date: 'August 2025',
      location: 'Nairobi, Kenya',
      description:
        'Panel discussion on digital advocacy and collaborative action plans for health system strengthening.',
      image: `${base}speaking.jpg`,
      isUpcoming: false,
    },
    {
      id: '5',
      title: 'WOLAP Gala Night',
      type: 'women',
      date: 'December 2025',
      location: 'Nairobi, Kenya',
      description:
        'Annual celebration honoring women leaders with worship, testimonies, and inspirational messages.',
      image: `${base}ministry.jpg`,
      isUpcoming: true,
    },
    {
      id: '6',
      title: 'Healing & Deliverance Conference',
      type: 'church',
      date: 'Quarterly',
      location: 'Various Locations',
      description:
        'Intensive ministry sessions focused on physical healing, emotional restoration, and spiritual freedom.',
      image: `${base}worship.jpg`,
      isUpcoming: true,
    },
  ];

  const filteredEvents = events.filter(
    (event) => activeFilter === 'all' || event.type === activeFilter
  );

  const filterOptions: { value: EventType; label: string; icon: React.ElementType }[] = [
    { value: 'all', label: 'All Events', icon: Mic },
    { value: 'corporate', label: 'Corporate', icon: Building2 },
    { value: 'church', label: 'Church', icon: Church },
    { value: 'women', label: "Women's", icon: Users },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const filters = filtersRef.current;
    const eventsContainer = eventsRef.current;

    if (!section || !heading || !filters || !eventsContainer) return;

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

      // Filters animation
      gsap.fromTo(
        filters.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: filters,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Events cards animation
      const eventCards = eventsContainer.querySelectorAll('.event-card');
      eventCards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: eventsContainer,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [filteredEvents]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'corporate':
        return 'bg-teal text-white';
      case 'church':
        return 'bg-gold text-white';
      case 'women':
        return 'bg-pink-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'corporate':
        return 'Corporate';
      case 'church':
        return 'Church';
      case 'women':
        return "Women's";
      default:
        return type;
    }
  };

  return (
    <section
      id="speaking"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #0B4F6C 1px, transparent 0)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold" />
            <span className="text-sm font-medium text-gold uppercase tracking-widest">
              Speaking & Engagements
            </span>
            <div className="w-12 h-px bg-gold" />
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-4">
            Invite Dr. Margaret Lubaale to{' '}
            <span className="text-teal">Speak</span>
          </h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto">
            Available for conferences, revival meetings, corporate events, and 
            women's gatherings. Bring the message of transformation to your audience.
          </p>
        </div>

        {/* Filter Buttons */}
        <div
          ref={filtersRef}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setActiveFilter(option.value)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${
                activeFilter === option.value
                  ? 'bg-teal text-white shadow-lg'
                  : 'bg-off-white text-charcoal hover:bg-teal/10'
              }`}
            >
              <option.icon className="w-4 h-4" />
              <span>{option.label}</span>
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div
          ref={eventsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="event-card group bg-off-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className={getTypeColor(event.type)}>
                    {getTypeLabel(event.type)}
                  </Badge>
                  {event.isUpcoming && (
                    <Badge className="bg-green-500 text-white">Upcoming</Badge>
                  )}
                </div>
                
                {/* Date Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-white/90 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-playfair text-lg font-bold text-charcoal mb-2 line-clamp-2 group-hover:text-teal transition-colors">
                  {event.title}
                </h3>
                
                <div className="flex items-center gap-2 text-charcoal/60 text-sm mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
                
                <p className="text-charcoal/70 text-sm line-clamp-2 mb-4">
                  {event.description}
                </p>
                
                {event.isUpcoming ? (
                  <Button
                    variant="outline"
                    className="w-full border-teal text-teal hover:bg-teal hover:text-white"
                    onClick={() => {
                      document.querySelector('#footer')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    className="w-full text-charcoal/60 hover:text-teal"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-teal rounded-2xl p-8 lg:p-12">
            <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-white mb-4">
              Have an Event in Mind?
            </h3>
            <p className="text-white/70 max-w-xl mx-auto mb-8">
              Whether it's a corporate conference, church revival, or women's gathering, 
              I'd love to bring a message of transformation to your audience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-600 text-white"
                onClick={() => {
                  document.querySelector('#footer')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Request Booking
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-teal"
              >
                <Mic className="w-5 h-5 mr-2" />
                View Speaker Kit
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Speaking;
