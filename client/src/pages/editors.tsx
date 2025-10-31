import { Button } from "@/components/ui/button";
import { Star, Award, Sparkles, Users, ExternalLink } from "lucide-react";
import { siteStats, socialLinks } from "@/data/siteStats";
import galleryHero from "@assets/501a3423af1aef06a5542c8cc008949d_1761566269222.jpg";

export default function Editors() {
  return (
    <div className="min-h-screen -mt-16">
      {/* Hero Section with Background Photo */}
      <section className="relative h-[60vh] flex items-center justify-center px-4">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${galleryHero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/92 to-black" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-primary mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-editors-title"
          >
            Featured Editors
          </h1>
          <p className="text-lg sm:text-xl text-foreground/80 italic" style={{ fontFamily: 'Playfair Display, serif' }}>
            Masters of the craft
          </p>
        </div>
      </section>

      {/* Content Section */}
      <div className="bg-black py-20 px-4">
        <div className="max-w-6xl mx-auto">

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-card/40 border border-border/40 rounded-md p-6 text-center">
            <Award className="w-10 h-10 text-primary mx-auto mb-3" />
            <div className="text-3xl font-bold text-primary mb-1">{siteStats.engagement.featuredEditors}</div>
            <div className="text-muted-foreground">Featured Editors</div>
          </div>
          <div className="bg-card/40 border border-border/40 rounded-md p-6 text-center">
            <Sparkles className="w-10 h-10 text-primary mx-auto mb-3" />
            <div className="text-3xl font-bold text-primary mb-1">{siteStats.community.projectsCompleted}+</div>
            <div className="text-muted-foreground">Projects Created</div>
          </div>
          <div className="bg-card/40 border border-border/40 rounded-md p-6 text-center">
            <Users className="w-10 h-10 text-primary mx-auto mb-3" />
            <div className="text-3xl font-bold text-primary mb-1">{siteStats.engagement.mentorshipSessions}+</div>
            <div className="text-muted-foreground">Mentorship Sessions</div>
          </div>
        </div>

        {/* About Featured Editors */}
        <div className="space-y-8 mb-16">
          <div className="bg-card/40 border border-border/40 rounded-md p-8">
            <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Become a Featured Editor
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed mb-4">
              Our featured editors are community members who consistently demonstrate exceptional skill, creativity, 
              and dedication to the craft. They inspire others, share knowledge, and push the boundaries of what's 
              possible in video editing.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Featured editors get exclusive opportunities including mentorship roles, collaboration projects with 
              brands, and prominent showcase of their work across our platforms.
            </p>
          </div>

          {/* How to Get Featured */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              How to Get Featured
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card/40 border border-border/40 rounded-md p-6">
                <div className="text-2xl font-bold text-primary mb-2">01</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Be Active</h3>
                <p className="text-muted-foreground">
                  Engage with the community, share your work, and provide helpful feedback to fellow editors.
                </p>
              </div>
              <div className="bg-card/40 border border-border/40 rounded-md p-6">
                <div className="text-2xl font-bold text-primary mb-2">02</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Participate</h3>
                <p className="text-muted-foreground">
                  Join challenges, competitions, and collaborative projects to showcase your unique style.
                </p>
              </div>
              <div className="bg-card/40 border border-border/40 rounded-md p-6">
                <div className="text-2xl font-bold text-primary mb-2">03</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Innovate</h3>
                <p className="text-muted-foreground">
                  Push creative boundaries and develop a signature editing style that stands out.
                </p>
              </div>
              <div className="bg-card/40 border border-border/40 rounded-md p-6">
                <div className="text-2xl font-bold text-primary mb-2">04</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Mentor</h3>
                <p className="text-muted-foreground">
                  Help others grow by sharing knowledge, tips, and constructive criticism.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-b from-primary/10 to-transparent border border-primary/30 rounded-md p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Start Your Journey
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our community today and begin your path to becoming a featured editor.
          </p>
          <Button
            asChild
            size="lg"
            className="text-lg px-12 py-7"
            data-testid="button-join-editors"
          >
            <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">
              JOIN COMMUNITY
              <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
        </div>
      </div>
    </div>
  );
}
