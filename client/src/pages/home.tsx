import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Users, BookOpen, Handshake, TrendingUp, ExternalLink } from "lucide-react";
import { SiDiscord, SiFacebook, SiTiktok, SiInstagram } from "react-icons/si";

// Import user's art gallery backgrounds
import galleryBg1 from "@assets/448c1a73172350a12b5fcfdf5b9ede06_1761563180255.jpg";
import galleryBg2 from "@assets/ac23f5388e98da6184aa94e256622125_1761563180255.jpg";
import galleryBg3 from "@assets/501a3423af1aef06a5542c8cc008949d_1761563180255.jpg";
import galleryBg4 from "@assets/a0fe58abd88c5c43397ed500dfdfdaad (1)_1761563180255.jpg";
import galleryBg5 from "@assets/0f92fe7f16607640da4a9a5213cedc30_1761563180255.jpg";

// Import gallery images
import starryNight from "@assets/generated_images/Starry_Night_inspired_abstract_18eec712.png";
import filmEditing from "@assets/generated_images/Film_editing_vintage_graphic_8e7ef15a.png";
import vintagePortrait from "@assets/generated_images/Vintage_artist_portrait_silhouette_9e3aa8e9.png";
import editMindTypo from "@assets/generated_images/Edit_mind_typography_art_4a5e169e.png";
import geometricPattern from "@assets/generated_images/Geometric_abstract_pattern_e205c665.png";
import creativeTools from "@assets/generated_images/Creative_tools_arrangement_02d49a14.png";
import motionWave from "@assets/generated_images/Motion_wave_abstract_c9307216.png";
import minimalistLandscape from "@assets/generated_images/Minimalist_landscape_artwork_46645348.png";
import playButton from "@assets/generated_images/Play_button_artistic_rendering_2762d065.png";

const galleryImages = [
  { src: starryNight, alt: "Abstract Starry Night inspired artwork in deep navy and golden yellow" },
  { src: filmEditing, alt: "Vintage film editing and camera symbols in golden yellow" },
  { src: vintagePortrait, alt: "Classical portrait silhouette with burgundy accents" },
  { src: editMindTypo, alt: "Edit mind, not video typography art" },
  { src: geometricPattern, alt: "Geometric abstract pattern in brand colors" },
  { src: creativeTools, alt: "Creative editing tools arranged artistically" },
  { src: motionWave, alt: "Abstract wave motion graphics" },
  { src: minimalistLandscape, alt: "Minimalist landscape with golden moon" },
  { src: playButton, alt: "Artistic play button with golden rays" },
];

export default function Home() {
  const [championshipOpen, setChampionshipOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for section fade-ins
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -20;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden relative">
      {/* Global Art Gallery Background */}
      <div 
        className="fixed inset-0 z-0 opacity-25"
        style={{
          backgroundImage: `url(${galleryBg1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-background/75 via-background/85 to-background" />

      {/* Hero Section */}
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
            {/* Championship Button - Secondary, Left */}
            <Button
              variant="outline"
              size="lg"
              onClick={() => setChampionshipOpen(true)}
              className="text-sm md:text-base px-6 md:px-8 py-5 md:py-6 border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
              data-testid="badge-championship-banner"
            >
              <span className="font-semibold tracking-wide">Championship</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            {/* JOIN COMMUNITY Button - Primary, Main */}
            <Button
              asChild
              size="lg"
              className="text-base md:text-lg px-10 md:px-14 py-6 md:py-7 font-bold tracking-wider shadow-2xl hover:shadow-primary/50 transition-all duration-300"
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
              <div className="w-1 h-3 bg-primary rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section 
        id="gallery" 
        className="py-20 md:py-32 px-4 relative section-fade z-10"
        ref={(el) => (sectionsRef.current[0] = el)}
      >
        {/* Gallery Section Background */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${galleryBg2})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 bg-background/85" />
        
        <div className="max-w-7xl mx-auto relative z-10" ref={galleryRef}>
          <div className="text-center mb-16 md:mb-24">
            <h2 
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
              data-testid="text-gallery-title"
            >
              A gallery of creativity,<br />discipline, and motion.
            </h2>
            <div className="w-24 h-0.5 bg-destructive mx-auto" />
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-[3/4] overflow-visible gallery-frame"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
                data-testid={`gallery-frame-${index}`}
              >
                {/* Frame Container - museum-style golden frame */}
                <div className="relative w-full h-full border-4 border-primary group-hover:border-primary group-hover:shadow-[0_0_40px_rgba(255,200,87,0.6)] transition-all duration-300 bg-black">
                  {/* Inner Shadow for depth */}
                  <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.7)] group-hover:shadow-[inset_0_0_35px_rgba(0,0,0,0.8)] transition-all duration-300 pointer-events-none z-10" />
                  
                  {/* Image - no scaling, only brightness change */}
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:brightness-125 group-hover:contrast-110 transition-all duration-500"
                  />
                  
                  {/* Spotlight Effect on Hover */}
                  <div className="absolute inset-0 bg-gradient-radial from-primary/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />
                  
                  {/* Museum spotlight from above */}
                  <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/15 blur-3xl group-hover:bg-primary/30 transition-all duration-500 pointer-events-none" />
                  
                  {/* Gallery wall light reflection */}
                  <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        className="py-20 md:py-32 px-4 bg-card/30 section-fade relative z-10"
        ref={(el) => (sectionsRef.current[1] = el)}
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p 
            className="text-xl md:text-2xl lg:text-3xl text-foreground/90 leading-relaxed"
            data-testid="text-about-description"
          >
            Curators is a creative movement uniting editors and storytellers to craft, connect, and inspire. 
            We believe creativity is innate — discovered by the individual, not taught.
          </p>

          <div className="w-16 h-0.5 bg-destructive mx-auto my-12" />

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div className="space-y-2">
              <div className="text-5xl md:text-6xl font-bold text-primary" data-testid="text-stat-members">3,000</div>
              <div className="text-lg text-muted-foreground">Community Members</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl md:text-6xl font-bold text-primary" data-testid="text-stat-editors">50</div>
              <div className="text-lg text-muted-foreground">Niche Editors</div>
            </div>
          </div>

          {/* Vision */}
          <div className="pt-12">
            <p className="text-lg md:text-xl text-muted-foreground flex items-center justify-center gap-3 flex-wrap" data-testid="text-vision">
              <span>Our Vision:</span>
              <ArrowRight className="h-5 w-5 text-primary" />
              <span className="text-primary font-semibold">10,000 Members</span>
              <span>&</span>
              <span className="text-primary font-semibold">200 Top Editors</span>
            </p>
            <p className="text-muted-foreground mt-2">Shaping the future of digital creativity</p>
          </div>

          <div className="pt-8">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base px-8 py-6 border-primary/30 hover:border-primary"
              data-testid="button-join-us-now"
            >
              <a href="https://discord.gg/QxjkvAq8NE" target="_blank" rel="noopener noreferrer">
                JOIN US NOW
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Community Benefits Section */}
      <section 
        id="community" 
        className="py-20 md:py-32 px-4 section-fade relative z-10"
        ref={(el) => (sectionsRef.current[2] = el)}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
              data-testid="text-benefits-title"
            >
              Where Creativity Meets Craft
            </h2>
            <p className="text-lg text-muted-foreground">Join a community that nurtures your creative journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Benefit 1 */}
            <div className="group space-y-4 hover-elevate p-6 rounded-md transition-all duration-300" data-testid="card-benefit-tutorials">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Exclusive Tutorials & Challenges</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Access weekly tutorials, edit battles, and creative challenges. Learn from the best and push your boundaries.
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="group space-y-4 hover-elevate p-6 rounded-md transition-all duration-300" data-testid="card-benefit-mastery">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Master Creative Thinking</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Learn beyond tools — discover your innate creativity and transform how you approach storytelling and editing.
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="group space-y-4 hover-elevate p-6 rounded-md transition-all duration-300" data-testid="card-benefit-collaboration">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Collaborate with Top Editors</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Connect with 3,000+ members and 50 niche editors. Get feedback, collaborate on projects, and grow together.
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="group space-y-4 hover-elevate p-6 rounded-md transition-all duration-300" data-testid="card-benefit-monetization">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Handshake className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Monetize Your Skills</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Gain opportunities to work with brands, participate in paid challenges, and turn your creativity into income.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="text-base px-10 py-6"
              data-testid="button-explore-community"
            >
              <a href="https://discord.gg/QxjkvAq8NE" target="_blank" rel="noopener noreferrer">
                EXPLORE COMMUNITY
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Sponsor Value Section */}
      <section 
        id="sponsors" 
        className="py-20 md:py-32 px-4 bg-card/30 border-y border-destructive/20 section-fade relative z-10"
        ref={(el) => (sectionsRef.current[3] = el)}
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 
            className="font-serif text-4xl md:text-5xl font-bold text-foreground"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-sponsors-title"
          >
            For Sponsors & Partners
          </h2>
          
          <div className="space-y-6 text-lg md:text-xl text-foreground/80 leading-relaxed">
            <p data-testid="text-sponsor-value">
              Unlock the potential of Mongolian editors and create massive digital engagement around 
              storytelling and brand integration.
            </p>
            
            <div className="bg-primary/5 border border-primary/20 rounded-md p-8 hover-elevate">
              <p className="font-semibold text-primary text-2xl md:text-3xl mb-4">
                100 Different Reels
              </p>
              <p className="text-foreground/70">
                About your product from 100 different creative accounts. 
                Authentic storytelling that reaches diverse audiences organically.
              </p>
            </div>
          </div>

          <div className="pt-6">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base px-10 py-6 border-primary/30"
              data-testid="button-partner-with-us"
            >
              <a href="https://discord.gg/QxjkvAq8NE" target="_blank" rel="noopener noreferrer">
                PARTNER WITH US
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-primary/20 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-8 text-sm md:text-base">
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-foreground/70 hover:text-primary transition-colors"
              data-testid="link-footer-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('community')}
              className="text-foreground/70 hover:text-primary transition-colors"
              data-testid="link-footer-community"
            >
              Community
            </button>
            <button
              onClick={() => setChampionshipOpen(true)}
              className="text-foreground/70 hover:text-primary transition-colors"
              data-testid="link-footer-events"
            >
              Events
            </button>
            <a
              href="https://discord.gg/QxjkvAq8NE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/70 hover:text-primary transition-colors"
              data-testid="link-footer-contact"
            >
              Contact
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mb-8">
            <a
              href="https://discord.gg/QxjkvAq8NE"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-md bg-primary/10 hover:bg-primary/20 transition-all hover-elevate"
              aria-label="Discord"
              data-testid="link-social-discord"
            >
              <SiDiscord className="h-5 w-5 text-primary" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61569425615113"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-md bg-primary/10 hover:bg-primary/20 transition-all hover-elevate"
              aria-label="Facebook"
              data-testid="link-social-facebook"
            >
              <SiFacebook className="h-5 w-5 text-primary" />
            </a>
            <a
              href="https://www.tiktok.com/@curators.academy"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-md bg-primary/10 hover:bg-primary/20 transition-all hover-elevate"
              aria-label="TikTok"
              data-testid="link-social-tiktok"
            >
              <SiTiktok className="h-5 w-5 text-primary" />
            </a>
            <a
              href="https://www.instagram.com/curators_community_"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-md bg-primary/10 hover:bg-primary/20 transition-all hover-elevate"
              aria-label="Instagram"
              data-testid="link-social-instagram"
            >
              <SiInstagram className="h-5 w-5 text-primary" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground" data-testid="text-copyright">
            <p>Curators © 2025 — A Gallery of Modern Creativity</p>
          </div>
        </div>
      </footer>

      {/* Championship Modal */}
      <Dialog open={championshipOpen} onOpenChange={setChampionshipOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="dialog-championship">
          <DialogHeader>
            <DialogTitle className="font-serif text-3xl md:text-4xl text-primary mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Short Editing Championship
            </DialogTitle>
          </DialogHeader>
          
          <div className="text-base md:text-lg space-y-6 text-foreground/80 mt-4">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">What is it?</h3>
              <p className="leading-relaxed">
                A nationwide championship where Mongolia's best short-form editors compete in 3 rounds. 
                Each round features 100 reels showcasing the creative power behind viral content.
              </p>
            </div>

            <div className="w-full h-0.5 bg-destructive/20" />

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Why now?</h3>
              <p className="leading-relaxed">
                Short-form content is the most consumed media today. Editors are the creative power 
                behind viral content, yet their artistry often goes unrecognized. It's time to change that.
              </p>
            </div>

            <div className="w-full h-0.5 bg-destructive/20" />

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Mission</h3>
              <p className="leading-relaxed">
                Start a real creativity competition that doesn't care where you're from, what tools you use, 
                or how old you are. If you have a phone or computer, you can build art with your screen.
              </p>
            </div>

            <div className="w-full h-0.5 bg-destructive/20" />

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">For Sponsors</h3>
              <p className="leading-relaxed">
                Unlock the potential of Mongolian editors and create massive digital engagement around 
                storytelling and brand integration. We can upload 100 different reels about your branding 
                (product) from 100 different accounts.
              </p>
            </div>

            <div className="pt-6">
              <Button
                asChild
                size="lg"
                className="w-full text-base py-6"
                data-testid="button-championship-join"
              >
                <a href="https://discord.gg/QxjkvAq8NE" target="_blank" rel="noopener noreferrer">
                  JOIN THE CHAMPIONSHIP
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Custom Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Sequential hero entrance animations */
        .hero-content {
          opacity: 1;
        }

        .hero-title {
          animation: fadeInUp 1s ease-out 0.2s both;
        }

        .hero-slogan {
          animation: fadeInUp 1s ease-out 0.4s both;
        }

        .hero-quote {
          animation: fadeInUp 1s ease-out 0.6s both;
        }

        .hero-button {
          animation: fadeInUp 1s ease-out 0.8s both;
        }

        /* Section fade-in on scroll */
        .section-fade {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .section-fade.section-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Gallery frame hover - prevent overflow */
        .gallery-frame {
          will-change: transform;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }

        html {
          scroll-behavior: smooth;
        }

        /* Optimize animations */
        @media (prefers-reduced-motion: reduce) {
          .hero-title,
          .hero-slogan,
          .hero-quote,
          .hero-button,
          .section-fade,
          .gallery-frame {
            animation: none;
            transition: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
