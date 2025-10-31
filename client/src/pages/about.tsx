import { Button } from "@/components/ui/button";
import { ExternalLink, Play } from "lucide-react";
import { siteStats, socialLinks } from "@/data/siteStats";
import { useState, useEffect } from "react";
import aboutBg from "@assets/080b08993f3906a2be20cb0ca839adea_1761910033154.jpg";

export default function About() {
  const [hideHeroText, setHideHeroText] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setHideHeroText(scrollPosition > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen -mt-16">
      {/* Hero Section - Full Screen with Gallery Background */}
      <section className="relative h-screen flex items-center justify-center px-4 pt-20 pb-20 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${aboutBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        
        {/* Black Filter Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/75 to-black/80" />
        
        {/* Bottom Fade to Black */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black pointer-events-none" />
        
        {/* Golden radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
        
        {!hideHeroText && (
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-3">
          {/* Main Title */}
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary tracking-tight leading-none"
            style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 0 40px rgba(212, 175, 55, 0.3)' }}
            data-testid="text-about-title"
          >
            CURATORS
          </h1>

          {/* Subtitle */}
          <p 
            className="text-base sm:text-lg md:text-xl text-foreground/90 font-light italic"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-about-subtitle"
          >
            Gallery of Modern Creators
          </p>
        </div>
        )}
      </section>

      {/* About Body Section - Black Background */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Paragraph 1 - Origin Story */}
          <div className="space-y-6">
            <p 
              className="text-lg leading-relaxed text-foreground/85"
              data-testid="text-origin"
            >
              Curators began as a small creative circle that believed editing is more than cutting videos — it's the art of shaping how people see the world.
            </p>
            <p 
              className="text-lg leading-relaxed text-foreground/85"
              data-testid="text-community"
            >
              Today, we are a growing community of 2,700+ creators united under one vision: to turn creativity into discipline, and discipline into legacy.
            </p>
          </div>

          {/* Paragraph 2 - Mission */}
          <div className="space-y-6">
            <p 
              className="text-lg leading-relaxed text-foreground/85"
              data-testid="text-mission"
            >
              Our mission is to empower creators to discover the artist within — not through tools, but through mindset.
            </p>
            <p 
              className="text-lg leading-relaxed text-foreground/85"
              data-testid="text-vision"
            >
              We unite editors, designers, and storytellers to build a new creative culture where art, technology, and purpose merge.
            </p>
          </div>

          {/* Van Gogh Quote - Center Aligned */}
          <blockquote 
            className="my-16 text-center"
            data-testid="text-quote"
          >
            <p 
              className="text-2xl md:text-3xl italic text-primary/90 mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              "We dream our paint and we paint our dream."
            </p>
            <footer className="text-base text-muted-foreground italic">
              — Vincent van Gogh
            </footer>
          </blockquote>

          {/* Paragraph 3 - Impact */}
          <div className="space-y-6">
            <p 
              className="text-lg leading-relaxed text-foreground/85"
              data-testid="text-impact"
            >
              Since our founding, Curators has organized two major creative events — including the Short Editing Championship — inspiring a new wave of young editors.
            </p>
            <p 
              className="text-lg leading-relaxed text-foreground/85"
              data-testid="text-reach"
            >
              Together, our members have reached over 50 million people across all social platforms.
            </p>
          </div>

          {/* Community Stats - 2 Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
            <div className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-primary">{siteStats.community.activeEditors}+</span>
                <span className="text-muted-foreground">active editors</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-primary">{siteStats.community.totalMembers}+</span>
                <span className="text-muted-foreground">Discord members</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-primary">{siteStats.championship.currentEdition}</span>
                <span className="text-muted-foreground">events organized</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-primary">50M+</span>
                <span className="text-muted-foreground">total reach</span>
              </div>
            </div>
          </div>

          {/* Golden Divider Line */}
          <div className="flex justify-center py-8">
            <div className="w-24 h-0.5 bg-primary/40" />
          </div>

          {/* CTA Block */}
          <div className="text-center space-y-8">
            <p 
              className="text-xl md:text-2xl text-foreground/90 italic"
              style={{ fontFamily: 'Playfair Display, serif' }}
              data-testid="text-cta"
            >
              If you believe creativity can change the world — you belong here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="text-base px-10 py-6"
                data-testid="button-join-community"
              >
                <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">
                  Join Community
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
              
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base px-10 py-6 bg-background/20 backdrop-blur-sm border-primary/40 hover:border-primary/60"
                data-testid="button-watch-trailer"
              >
                <a href="#" onClick={(e) => e.preventDefault()}>
                  Watch Trailer
                  <Play className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
