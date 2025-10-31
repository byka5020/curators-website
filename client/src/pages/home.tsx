import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { socialLinks, siteStats } from "@/data/siteStats";
import galleryHero from "@assets/501a3423af1aef06a5542c8cc008949d_1761566269222.jpg";

export default function Home() {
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
        
        {/* Dark Black Filter Overlay (no navy blue) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/80 to-black/85" />
        
        {/* Golden radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-12">
          {/* Main Title */}
          <h1 
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-primary tracking-tight leading-none mb-6"
            style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 0 40px rgba(212, 175, 55, 0.3)' }}
            data-testid="text-hero-title"
          >
            CURATORS
          </h1>

          {/* Slogan */}
          <p 
            className="text-2xl sm:text-3xl md:text-4xl text-foreground/90 font-light italic"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-slogan"
          >
            Edit mind, not video.
          </p>

          {/* Community Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-4xl mx-auto">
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
          <div className="pt-8">
            <Button
              asChild
              size="lg"
              className="text-lg px-12 py-7"
              data-testid="button-join-hero"
            >
              <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">
                JOIN COMMUNITY
                <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-16 animate-bounce">
            <div className="w-6 h-10 border-2 border-primary/40 rounded-full mx-auto flex items-start justify-center p-2">
              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
