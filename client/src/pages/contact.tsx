import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, ExternalLink } from "lucide-react";
import { SiDiscord, SiFacebook, SiTiktok, SiInstagram } from "react-icons/si";
import { socialLinks } from "@/data/siteStats";
import galleryHero from "@assets/501a3423af1aef06a5542c8cc008949d_1761566269222.jpg";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ScrollIndicator } from "@/components/ScrollIndicator";

export default function Contact() {
  return (
    <div className="min-h-screen -mt-16">
      {/* Hero Section with Background Photo */}
      <section className="relative h-[60vh] flex items-center justify-center px-4">
        <motion.div 
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.25, 0.4, 0.25, 1] }}
          style={{
            backgroundImage: `url(${galleryHero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/92 to-black" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-primary mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-contact-title"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-lg sm:text-xl text-foreground/80 italic" 
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Let's connect
          </motion.p>
        </div>
        
        {/* Scroll Indicator */}
        <ScrollIndicator />
      </section>

      {/* Content Section */}
      <div className="bg-black py-20 px-4">
        <div className="max-w-4xl mx-auto">

        {/* Contact Methods */}
        <AnimatedSection>
          <div className="space-y-6 mb-16">
            <AnimatedSection delay={0.1}>
              <div className="bg-card/40 border border-border/40 p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-primary/30 bg-primary/5 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-2">Discord Community</h3>
                    <p className="text-muted-foreground mb-4">
                      The fastest way to reach us is through our Discord server. Join our community and chat with us directly.
                    </p>
                    <Button
                      asChild
                      size="lg"
                      data-testid="button-discord"
                    >
                      <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">
                        JOIN DISCORD
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-card/40 border border-border/40 p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-primary/30 bg-primary/5 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-2">Email</h3>
                    <p className="text-muted-foreground mb-2">
                      For business inquiries, partnerships, or other formal communications:
                    </p>
                    <a 
                      href="mailto:contact@curators.mn" 
                      className="text-primary hover:text-primary/80 transition-colors text-lg"
                      data-testid="link-email"
                    >
                      contact@curators.mn
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </AnimatedSection>

        {/* Social Media */}
        <AnimatedSection>
          <div className="text-center bg-card/40 border border-border/40 p-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Follow Us
            </h2>
            <p className="text-muted-foreground mb-8">
              Stay updated with our latest content, events, and community highlights
            </p>
            <div className="flex justify-center gap-6">
              <a
                href={socialLinks.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 border border-primary/30 bg-primary/5 flex items-center justify-center text-primary hover-elevate active-elevate-2 transition-all duration-300"
                data-testid="link-social-discord"
              >
                <SiDiscord className="h-7 w-7" />
              </a>
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 border border-primary/30 bg-primary/5 flex items-center justify-center text-primary hover-elevate active-elevate-2 transition-all duration-300"
                data-testid="link-social-facebook"
              >
                <SiFacebook className="h-7 w-7" />
              </a>
              <a
                href={socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 border border-primary/30 bg-primary/5 flex items-center justify-center text-primary hover-elevate active-elevate-2 transition-all duration-300"
                data-testid="link-social-tiktok"
              >
                <SiTiktok className="h-7 w-7" />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 border border-primary/30 bg-primary/5 flex items-center justify-center text-primary hover-elevate active-elevate-2 transition-all duration-300"
                data-testid="link-social-instagram"
              >
                <SiInstagram className="h-7 w-7" />
              </a>
            </div>
          </div>
        </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
