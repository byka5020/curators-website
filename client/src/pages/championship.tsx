import { Button } from "@/components/ui/button";
import { ExternalLink, Handshake } from "lucide-react";
import { socialLinks } from "@/data/siteStats";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import championshipBg from "@assets/e6ab8ee37b91ddf03c17421d5f23182f_1761911502960.jpg";

const rounds = [
  {
    number: "1",
    name: "Concept & Cut",
    description: "Editors receive identical source footage and must create a short (≤ 30s) edit expressing emotion and rhythm.",
  },
  {
    number: "2",
    name: "Story & Sound",
    description: "Participants remix given materials with music and sound design, creating narrative cohesion.",
  },
  {
    number: "3",
    name: "Final Masterpiece",
    description: "Top 20 editors deliver their final version — judged for originality, flow, and audience impact.",
  },
];

export default function Championship() {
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
      {/* Hero Section - Full Screen with Art Studio Background */}
      <section className="relative h-screen flex items-center justify-center px-4 pt-20 pb-20 overflow-hidden">
        {/* Background Image - Animated Zoom Out */}
        <motion.div 
          className="absolute inset-0 hero-bg-championship"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.25, 0.4, 0.25, 1] }}
          style={{
            backgroundImage: `url(${championshipBg})`,
            backgroundRepeat: 'no-repeat',
          }}
        />
        
        {/* Black Filter Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/55 to-black/60" />
        
        {/* Bottom Fade to Black */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black pointer-events-none" />
        
        {/* Golden radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
        
        {!hideHeroText && (
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-3">
          {/* Main Title - Animated */}
          <motion.h1 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tight leading-tight"
            style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 0 40px rgba(212, 175, 55, 0.3)' }}
            data-testid="text-championship-title"
          >
            SHORT EDITING CHAMPIONSHIP
          </motion.h1>

          {/* Subtitle - Animated */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-sm sm:text-base md:text-lg text-foreground/90 font-light italic"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-championship-subtitle"
          >
            Where editors become legends.
          </motion.p>
        </div>
        )}
        
        {/* Scroll Indicator */}
        <ScrollIndicator />
      </section>

      {/* Content Section - Black Background */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-5xl mx-auto space-y-20">
          
          {/* Intro Paragraph */}
          <AnimatedSection>
            <div className="max-w-4xl mx-auto">
              <p 
                className="text-base md:text-lg leading-normal text-foreground/85 text-center"
                data-testid="text-intro"
              >
                The Short Editing Championship is Mongolia's first national creative battle for editors — a stage where discipline meets imagination.
                Each participant transforms raw clips into storytelling art. The goal is not only to edit videos but to edit minds.
              </p>
            </div>
          </AnimatedSection>

          {/* Overview Block */}
          <AnimatedSection>
            <div>
              <h2 
                className="text-2xl md:text-3xl font-bold text-center text-primary mb-8"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="text-overview-heading"
              >
                About the Championship
              </h2>
              <div className="space-y-6 max-w-4xl mx-auto">
                <p className="text-base leading-normal text-foreground/85">
                  This three-round competition brings together over 100 editors from across the country.
                  Each round tests creativity, storytelling, and technique.
                </p>
                <p className="text-base leading-normal text-foreground/85">
                  Judged by expert editors and public votes, this event represents a new movement for Mongolian digital culture.
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Round Structure Block */}
          <AnimatedSection>
            <div>
              {/* Golden Divider */}
              <div className="flex justify-center mb-12">
                <div className="w-24 h-0.5 bg-primary/40" />
              </div>

              <h2 
                className="text-2xl md:text-3xl font-bold text-center text-primary mb-12"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="text-format-heading"
              >
                Competition Format
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {rounds.map((round, idx) => (
                  <AnimatedSection key={round.number} delay={idx * 0.1}>
                    <div 
                      className="border border-primary/20 bg-black p-6 relative"
                      data-testid={`round-${round.number}`}
                    >
                      <div className="absolute top-0 left-0 w-full h-0.5 bg-primary/40" />
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <span className="text-primary/60 text-sm font-light">{round.number}</span>
                          <h3 className="text-base font-semibold text-foreground uppercase tracking-wide">
                            {round.name}
                          </h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {round.description}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Awards Block */}
          <AnimatedSection>
            <div>
              {/* Golden Divider */}
              <div className="flex justify-center mb-12">
                <div className="w-24 h-0.5 bg-primary/40" />
              </div>

              <h2 
                className="text-2xl md:text-3xl font-bold text-center text-primary mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="text-awards-heading"
              >
                Champions & Recognition
              </h2>
              <p 
                className="text-lg text-center text-muted-foreground mb-12"
                data-testid="text-awards-subheading"
              >
                Two titles — One vision.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
                <div className="text-center space-y-3">
                  <h3 className="text-xl font-bold text-primary">Expert Champion</h3>
                  <p className="text-base text-muted-foreground">
                    Chosen by professional editors and judges.
                  </p>
                </div>
                <div className="text-center space-y-3">
                  <h3 className="text-xl font-bold text-primary">Fan Champion</h3>
                  <p className="text-base text-muted-foreground">
                    Voted by the community on Discord and social platforms.
                  </p>
                </div>
              </div>

              {/* Quote Block */}
              <blockquote 
                className="text-center"
                data-testid="text-awards-quote"
              >
                <p 
                  className="text-lg md:text-xl italic text-primary/90"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  "True victory belongs to those who edit with soul."
                </p>
              </blockquote>
            </div>
          </AnimatedSection>

          {/* Impact Block */}
          <AnimatedSection>
            <div>
              {/* Golden Divider */}
              <div className="flex justify-center mb-12">
                <div className="w-24 h-0.5 bg-primary/40" />
              </div>

              <h2 
                className="text-2xl md:text-3xl font-bold text-center text-primary mb-8"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="text-impact-heading"
              >
                Why It Matters
              </h2>
              <div className="space-y-6 max-w-4xl mx-auto">
                <p className="text-base leading-normal text-foreground/85">
                  This championship is more than competition — it's cultural evolution.
                  We aim to ignite a generation of creative editors who represent Mongolia globally.
                </p>
                <p className="text-base leading-normal text-foreground/85">
                  Our last events reached 50 million+ people online and inspired thousands to begin editing.
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Sponsor & Partner Block */}
          <AnimatedSection>
            <div>
              {/* Golden Divider */}
              <div className="flex justify-center mb-12">
                <div className="w-24 h-0.5 bg-primary/40" />
              </div>

              <h2 
                className="text-2xl md:text-3xl font-bold text-center text-primary mb-8"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="text-partners-heading"
              >
                Partners & Supporters
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-base leading-normal text-foreground/85 text-center">
                  Curators collaborates with brands and foundations to empower young talent and spread creative culture.
                  Partnership opportunities include co-branding, content sponsorship, and mentorship programs.
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Golden Divider */}
          <div className="flex justify-center">
            <div className="w-24 h-0.5 bg-primary/40" />
          </div>

          {/* CTA Block */}
          <AnimatedSection>
            <div className="text-center space-y-8">
              <p 
                className="text-xl md:text-2xl text-foreground/90 italic"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="text-cta"
              >
                Join the movement. Create your edit. Inspire a generation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  asChild
                  className="text-base px-6 py-3"
                  data-testid="button-register"
                >
                  <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">
                    Register Now
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                
                <Button
                  asChild
                  variant="outline"
                  className="text-base px-6 py-3 bg-background/20 backdrop-blur-sm border-primary/40 hover:border-primary/60"
                  data-testid="button-partner"
                >
                  <a href="/contact">
                    Become a Partner
                    <Handshake className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
