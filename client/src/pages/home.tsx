import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { socialLinks, siteStats } from "@/data/siteStats";
import { useState, useEffect } from "react";
import galleryHero from "@assets/501a3423af1aef06a5542c8cc008949d_1761566269222.jpg";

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
    <div className="min-h-screen -mt-16">
      {/* Hero Section with Darkened Black Filter - Full Screen */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 pb-20">
        {/* Background Image */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${galleryHero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        
        {/* Darker Black Filter Overlay (increased opacity) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/92 to-black/95" />
        
        {/* Golden radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          {/* Main Title - Smaller */}
          <h1 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-primary tracking-tight leading-none"
            style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 0 40px rgba(212, 175, 55, 0.3)' }}
            data-testid="text-hero-title"
          >
            CURATORS
          </h1>

          {/* Slogan */}
          <p 
            className="text-xl sm:text-2xl md:text-3xl text-foreground/90 font-light italic pt-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-slogan"
          >
            Edit mind, not video.
          </p>
        </div>
      </section>

      {/* Stats Section - Appears on Scroll */}
      <section className={`py-20 px-4 bg-black transition-all duration-700 ${showStats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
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

          </div>

          {/* Join Community CTA */}
          <div className="pt-12">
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
    </div>
  );
}
