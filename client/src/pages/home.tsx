import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight, BookOpen, Trophy, Users, Package } from "lucide-react";
import { Link } from "wouter";
import { socialLinks, siteStats } from "@/data/siteStats";
import { useState, useEffect } from "react";
import galleryHero from "@assets/e27d6ea8b5bd8f646777eb4d534e62d8_1761899036239.jpg";

export default function Home() {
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
        
        {!hideHeroText && (
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-3">
          {/* Main Title */}
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary tracking-tight leading-none"
            style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 0 40px rgba(212, 175, 55, 0.3)' }}
            data-testid="text-hero-title"
          >
            CURATORS
          </h1>

          {/* Slogan */}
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

      {/* Main Content - Black Background */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-6xl mx-auto space-y-32">
          
          {/* Stats Section */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-center text-primary mb-16" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Community
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-12">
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

          {/* About Preview */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
              Gallery of Modern Creators
            </h2>
            <p className="text-lg leading-relaxed text-foreground/85">
              Curators began as a small creative circle that believed editing is more than cutting videos — it's the art of shaping how people see the world.
              We unite editors, designers, and storytellers to build a new creative culture where art, technology, and purpose merge.
            </p>
            <div className="pt-4">
              <Button asChild variant="outline" className="bg-background/20 backdrop-blur-sm border-primary/40">
                <Link href="/about">
                  Learn Our Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Community Levels Preview */}
          <div>
            <div className="flex justify-center mb-8">
              <div className="w-24 h-0.5 bg-primary/40" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Five Levels of Growth
            </h2>
            <p className="text-lg text-center text-foreground/85 mb-8 max-w-3xl mx-auto">
              Our structure defines growth. Every level represents a deeper understanding of visual storytelling — from first edit to artistic mastery.
            </p>
            <div className="flex justify-center gap-4 flex-wrap max-w-3xl mx-auto mb-8">
              {["Overlayer", "Editor", "Curator", "Composer", "Designer"].map((level, i) => (
                <div key={i} className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
                  <span className="text-sm font-semibold text-primary">{level}</span>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Button asChild variant="outline" className="bg-background/20 backdrop-blur-sm border-primary/40">
                <Link href="/community">
                  Explore Community
                  <Users className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Championship Preview */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center mb-8">
              <div className="w-24 h-0.5 bg-primary/40" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
              Short Editing Championship
            </h2>
            <p className="text-lg leading-relaxed text-foreground/85">
              Mongolia's first national creative battle for editors — a stage where discipline meets imagination.
              Three rounds of competition testing creativity, storytelling, and technique. 
              Judged by expert editors and public votes.
            </p>
            <div className="pt-4">
              <Button asChild variant="outline" className="bg-background/20 backdrop-blur-sm border-primary/40">
                <Link href="/championship">
                  View Championship
                  <Trophy className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Editors Preview */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center mb-8">
              <div className="w-24 h-0.5 bg-primary/40" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
              The Artists Behind the Cut
            </h2>
            <p className="text-lg leading-relaxed text-foreground/85">
              In Curators, editors are not just technicians — they are storytellers, craftsmen, and digital artists.
              Each frame they create carries rhythm, emotion, and meaning.
            </p>
            <div className="pt-4">
              <Button asChild variant="outline" className="bg-background/20 backdrop-blur-sm border-primary/40">
                <Link href="/editors">
                  Meet Our Editors
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Resources Preview */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center mb-8">
              <div className="w-24 h-0.5 bg-primary/40" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
              Creative Toolkit
            </h2>
            <p className="text-lg leading-relaxed text-foreground/85">
              A living library of learning materials, templates, mindset guides, and community tools.
              From editing packs to creative psychology — everything designed to help you create with clarity and discipline.
            </p>
            <div className="pt-4">
              <Button asChild variant="outline" className="bg-background/20 backdrop-blur-sm border-primary/40">
                <Link href="/resources">
                  Explore Resources
                  <Package className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center space-y-8">
            <div className="flex justify-center mb-8">
              <div className="w-24 h-0.5 bg-primary/40" />
            </div>
            <p 
              className="text-xl md:text-2xl text-foreground/90 italic"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Join our movement. Edit your mind. Curate your craft.
            </p>
            <Button
              asChild
              size="lg"
              data-testid="button-join-community"
            >
              <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">
                Join Community
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

        </div>
      </section>
      </div>
    </>
  );
}
