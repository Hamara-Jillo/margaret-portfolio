import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Calendar, Users, Flame, Heart, Radio } from 'lucide-react';
import ReactPlayer from 'react-player';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
const base = import.meta.env.BASE_URL;

gsap.registerPlugin(ScrollTrigger);

const Ministry = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  // Updated video data with real/placeholder URLs
  const videos = [
    {
      id: '1',
      title: 'Sunday Prayer Hour - Healing Revival',
      url: 'https://youtu.be/8USsn7bsaXw', // Replace with your actual link
      thumbnail: `${base}worship.jpg`,
      duration: '24:44',
      date: 'Every Sunday, 10:00 AM EAT',
    },
    {
      id: '2',
      title: 'WOLAP Women of Love and Prayer Gala',
      url: 'https://youtu.be/SddUyramXaw', // Replace with your actual link
      thumbnail: `${base}preaching.jpg`,
      duration: '1:17:12',
      date: 'Annual Event',
    },
    {
      id: '3',
      title: 'Healing Testimonies Night',
      url: 'https://youtu.be/EVo-YF3jjEs', // Replace with your actual link
      thumbnail: `${base}ministry.jpg`,
      duration: '1:03:05',
      date: 'Monthly Gathering',
    },
  ];

  const galleryImages = [
    { src: `${base}worship.jpg`, caption: 'Leading Worship' },
    { src: `${base}ministry.jpg`, caption: 'Prayer Ministry' },
    { src: `${base}preaching.jpg`, caption: 'Preaching the Word' },
    { src: `${base}speaking.jpg`, caption: 'Conference Speaking' },
  ];

  const activeVideo = videos.find((v) => v.id === selectedVideo);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const orb = orbRef.current;
    const content = contentRef.current;
    const gallery = galleryRef.current;

    if (!section || !heading || !orb || !content || !gallery) return;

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

      // Orb animations
      gsap.to(orb, {
        scale: 1.05,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      gsap.to(orb.querySelector('.orb-inner'), {
        rotation: 360,
        duration: 20,
        ease: 'none',
        repeat: -1,
      });

      // Content fade in
      gsap.fromTo(
        content.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Gallery items
      const galleryItems = gallery.querySelectorAll('.gallery-item');
      galleryItems.forEach((item, index) => {
        gsap.fromTo(
          item,
          { y: 60, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gallery,
              start: 'top 80%',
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
      id="ministry"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-teal overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="absolute top-20 left-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Flame className="w-5 h-5 text-gold" />
            <span className="text-sm font-medium text-gold uppercase tracking-widest">
              Share The Love Center
            </span>
            <Flame className="w-5 h-5 text-gold" />
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Carrying the <span className="text-gold">Fire</span> of Revival
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Through Sunday Prayer Hour and revival meetings, we create spaces 
            where heaven touches earth and lives are forever transformed.
          </p>
        </div>

        {/* 3D Orb Visual */}
        <div ref={orbRef} className="relative flex justify-center mb-16">
          <div className="relative w-48 h-48 lg:w-64 lg:h-64">
            <div className="orb-inner absolute inset-0 rounded-full border-2 border-gold/30" />
            <div className="absolute inset-4 rounded-full border border-gold/50 animate-pulse-slow" />
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-gold/40 to-gold/10 flex items-center justify-center">
              <Heart className="w-16 h-16 lg:w-20 lg:h-20 text-gold animate-pulse-slow" />
            </div>
            <div className="absolute inset-0 rounded-full bg-gold/20 blur-2xl animate-pulse-slow" />
          </div>
        </div>

        {/* Ministry Content */}
        <div ref={contentRef} className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center">
                <Radio className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h3 className="font-playfair text-xl font-bold text-white">Sunday Prayer Hour</h3>
                <p className="text-white/60 text-sm">Live Every Sunday</p>
              </div>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              Join thousands across Kenya and beyond every Sunday at 10:00 AM EAT 
              for a powerful time of intercession, worship, and divine encounters.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              {['Healing', 'Deliverance', 'Worship', 'Intercession'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-gold/20 rounded-full text-sm text-gold">{tag}</span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="https://facebook.com/ukoo.lubaale" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gold text-white rounded-full font-medium hover:bg-gold-600 transition-all">
                <Play size={16} />
                <span>Watch Live</span>
              </a>
              <a href="#footer" className="flex items-center justify-center gap-2 px-5 py-2.5 border border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-all">
                <Calendar size={16} />
                <span>Join Prayer List</span>
              </a>
            </div>
          </div>

          <div className="space-y-6">
            {[
              { icon: Users, title: 'WOLAP Network', desc: 'Women of Love and Prayer - empowering women to lead with courage.' },
              { icon: Flame, title: 'Revival Meetings', desc: 'Monthly gatherings focused on healing, deliverance, and spiritual awakening.' },
              { icon: Heart, title: 'Healing Ministry', desc: 'Witnessing miracles of physical restoration and spiritual transformation.' }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-white/60 text-sm">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Gallery */}
        <div className="mb-16">
          <h3 className="font-playfair text-2xl font-bold text-white text-center mb-8">Recent Messages</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <div
                key={video.id}
                className="group relative rounded-xl overflow-hidden cursor-pointer bg-charcoal"
                onClick={() => setSelectedVideo(video.id)}
              >
                <div className="aspect-video">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-glow">
                    <Play className="w-6 h-6 text-white ml-1" fill="white" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-medium text-sm line-clamp-2">{video.title}</p>
                  <p className="text-white/60 text-xs mt-1">{video.date}</p>
                </div>
                <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 rounded text-xs text-white">{video.duration}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Gallery */}
        <div ref={galleryRef}>
          <h3 className="font-playfair text-2xl font-bold text-white text-center mb-8">Ministry Moments</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="gallery-item group relative aspect-square rounded-xl overflow-hidden">
                <img src={image.src} alt={image.caption} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-teal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium text-sm">{image.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Video Dialog with ReactPlayer */}
      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl bg-charcoal border-white/10 p-0 overflow-hidden sm:rounded-2xl">
          <DialogHeader className="p-4 bg-charcoal/50 backdrop-blur-md border-b border-white/5">
            <DialogTitle className="text-white font-playfair pr-8">
              {activeVideo?.title}
            </DialogTitle>
      </DialogHeader>
    
    <div className="aspect-video bg-black relative">
     <ReactPlayer
      src ={activeVideo?.url}
      width="100%"
      height="100%" 
      controls={true}
      playing={!!selectedVideo}
      light={activeVideo?.thumbnail}
      />
    </div>
    
    <div className="p-4 bg-charcoal/50 text-white/60 text-sm flex justify-between items-center">
      <span>{activeVideo?.date}</span>
      <span className="text-gold font-medium">{activeVideo?.duration}</span>
    </div>
  </DialogContent>
</Dialog>
    </section>
  );
};

export default Ministry;