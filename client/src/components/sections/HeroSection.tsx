import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";
import galleryBg4 from "@assets/a0fe58abd88c5c43397ed500dfdfdaad (1)_1761563180255.jpg";

interface HeroSectionProps {
  scrollY: number;
  onChampionshipClick: () => void;
}

export function HeroSection({ scrollY, onChampionshipClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 z-10">
      {/* Hero Gallery Background */}
      <div 
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage: `url(${galleryBg4})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translateY(${scrollY * 0.3}px)`,
        }}
      />
      
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background pointer-events-none" />
      <div 
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 hero-content">
        {/* Main Title */}
        <h1 
          className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-foreground tracking-tight leading-none hero-title mb-8"
          style={{ fontFamily: 'Playfair Display, serif' }}
          data-testid="text-hero-title"
        >
          CURATORS
        </h1>

        {/* Slogan */}
        <p 
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-foreground/90 font-light italic hero-slogan"
          style={{ fontFamily: 'Playfair Display, serif' }}
          data-testid="text-slogan"
        >
          Edit mind, not video.
        </p>

        {/* Van Gogh Quote */}
        <blockquote className="max-w-3xl mx-auto pt-6 hero-quote">
          <p 
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-light italic leading-relaxed"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-quote"
          >
            "We dream our paint and we paint our dream."
          </p>
          <footer className="text-sm md:text-base text-muted-foreground/70 mt-3" data-testid="text-quote-author">
            — Vincent van Gogh
          </footer>
        </blockquote>

        {/* CTA Buttons */}
        <div className="pt-8 hero-button flex flex-wrap items-center justify-center gap-4">
          {/* Championship Button - Burgundy, Same Size, Left */}
          <Button
            size="lg"
            onClick={onChampionshipClick}
            className="text-base md:text-lg px-10 md:px-14 py-6 md:py-7 font-bold tracking-wider bg-destructive text-destructive-foreground border-2 border-destructive-border shadow-xl hover:shadow-destructive/50 transition-all duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="badge-championship-banner"
          >
            <span>Championship</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          {/* JOIN COMMUNITY Button - Primary Golden, Same Size, Right */}
          <Button
            asChild
            size="lg"
            className="text-base md:text-lg px-10 md:px-14 py-6 md:py-7 font-bold tracking-wider shadow-xl hover:shadow-primary/50 transition-all duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="button-join-community"
          >
            <a href="https://discord.gg/QxjkvAq8NE" target="_blank" rel="noopener noreferrer">
              JOIN COMMUNITY
              <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>

        {/* Subtle scroll indicator */}
        <div className="pt-16 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full mx-auto flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
