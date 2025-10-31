import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { socialLinks, siteStats } from "@/data/siteStats";
import { useState, useEffect } from "react";
import galleryHero from "@assets/e27d6ea8b5bd8f646777eb4d534e62d8_1761899036239.jpg";

export default function Home() {
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowStats(scrollPosition > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="-mt-16">
      {/* Hero Section with Darkened Black Filter - Full Screen */}
      <section className="relative h-screen flex items-center justify-center px-4 pt-20 pb-20 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${galleryHero})`,
            backgroundSize: '130%',
            backgroundPosition: '65% 32%',
            backgroundRepeat: 'no-repeat',
          }}
        />
        
        {/* Black Filter Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/65 to-black/70" />
        
        {/* Bottom Fade to Black - Creates smooth transition */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black pointer-events-none" />
        
        {/* Golden radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
        
        {!showStats && (
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-3">
          {/* Main Title - Smaller */}
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary tracking-tight leading-none"
            style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 0 40px rgba(212, 175, 55, 0.3)' }}
            data-testid="text-hero-title"
          >
            CURATORS
          </h1>

          {/* Slogan - Smaller */}
          <p 
            className="text-base sm:text-lg md:text-xl text-foreground/90 font-light italic"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-slogan"
          >
            Edit mind, not video.
          </p>
        </div>
        )}
      </section>

      {/* Stats Section - Appears on Scroll */}
      {showStats && (
      <section className="py-20 px-4 bg-black animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary mb-16" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Community
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center" data-testid="stat-members">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{siteStats.community.totalMembers}+</div>
              <div className="text-sm md:text-base text-muted-foreground">Community Members</div>
            </div>
            <div className="text-center" data-testid="stat-projects">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{siteStats.community.projectsCompleted}+</div>
              <div className="text-sm md:text-base text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center" data-testid="stat-editors">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{siteStats.community.activeEditors}+</div>
              <div className="text-sm md:text-base text-muted-foreground">Active Editors</div>
            </div>
            <div className="text-center" data-testid="stat-countries">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{siteStats.community.countriesRepresented}</div>
              <div className="text-sm md:text-base text-muted-foreground">Countries</div>
            </div>
          </div>

          {/* Join Community CTA */}
          <div className="pt-12 text-center">
            <Button
              asChild
              size="lg"
              className="text-lg px-12 py-7"
              data-testid="button-join-community"
            >
              <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">
                JOIN COMMUNITY
                <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>
      )}
      </div>
    </>
  );
}
