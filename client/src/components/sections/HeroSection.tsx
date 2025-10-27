import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";
import galleryPhoto from "@assets/file_00000000f12c61f8bc6a0ea3182dd5c1_1761564979013.png";

interface HeroSectionProps {
  scrollY: number;
  onChampionshipClick: () => void;
}

export function HeroSection({ scrollY, onChampionshipClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 z-10">
      {/* Full Gallery Photo Background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${galleryPhoto})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transform: `translateY(${scrollY * 0.2}px)`,
        }}
      />
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/65 pointer-events-none" />
      
      {/* Golden radial glow for elegance */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 hero-content">
        {/* Main Title - Golden */}
        <h1 
          className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-primary tracking-tight leading-none hero-title mb-8"
          style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 0 40px rgba(212, 175, 55, 0.3)' }}
          data-testid="text-hero-title"
        >
          CURATORS
        </h1>

        {/* Welcome Message */}
        <p 
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-foreground/95 font-light hero-slogan"
          style={{ fontFamily: 'Playfair Display, serif' }}
          data-testid="text-welcome"
        >
          Welcome to Curators.
        </p>

        {/* Tagline */}
        <p 
          className="text-xl sm:text-2xl md:text-3xl text-foreground/90 font-light italic hero-quote max-w-3xl mx-auto"
          style={{ fontFamily: 'Playfair Display, serif' }}
          data-testid="text-tagline"
        >
          A gallery of creativity, discipline, and motion.
        </p>

        {/* CTA Buttons */}
        <div className="pt-8 hero-button flex flex-wrap items-center justify-center gap-6">
          {/* JOIN COMMUNITY Button - Primary Golden */}
          <Button
            asChild
            size="lg"
            className="text-base md:text-lg px-10 md:px-12 py-6 md:py-7 font-bold tracking-wider shadow-2xl hover:shadow-primary/60 transition-all duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="button-join-community"
          >
            <a href="https://discord.gg/QxjkvAq8NE" target="_blank" rel="noopener noreferrer">
              JOIN COMMUNITY
              <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </Button>

          {/* WATCH TRAILER Button - Secondary Outlined */}
          <Button
            size="lg"
            variant="outline"
            onClick={onChampionshipClick}
            className="text-base md:text-lg px-10 md:px-12 py-6 md:py-7 font-bold tracking-wider border-2 border-primary text-primary bg-transparent hover:bg-primary/10 shadow-2xl hover:shadow-primary/40 transition-all duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="button-watch-trailer"
          >
            <span>WATCH TRAILER</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Subtle scroll indicator */}
        <div className="pt-16 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/40 rounded-full mx-auto flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
