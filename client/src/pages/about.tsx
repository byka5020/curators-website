import { BookOpen, Target, Users, Award } from "lucide-react";
import { siteStats } from "@/data/siteStats";
import galleryHero from "@assets/501a3423af1aef06a5542c8cc008949d_1761566269222.jpg";

export default function About() {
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
            data-testid="text-about-title"
          >
            Our Mission
          </h1>
          <p className="text-lg sm:text-xl text-foreground/80 italic" style={{ fontFamily: 'Playfair Display, serif' }}>
            Celebrating the artistry of digital editors
          </p>
        </div>
      </section>

      {/* Content Section */}
      <div className="bg-black py-20 px-4">
        <div className="max-w-6xl mx-auto">

        {/* Main Content */}
        <div className="space-y-12 mb-16">
          <div className="prose prose-lg max-w-none text-foreground/80">
            <p className="text-lg leading-relaxed" data-testid="text-mission">
              Curators is a <span className="text-primary font-semibold">creative movement</span> dedicated to celebrating 
              the artistry of digital editors. We believe editing is not just a technical skill — 
              it's a form of storytelling, an art that shapes how the world sees content.
            </p>

            <p className="text-lg leading-relaxed mt-6" data-testid="text-vision">
              Like curators in a museum select and present masterpieces, editors curate raw footage into compelling narratives. 
              We're building a community where this invisible art becomes visible, celebrated, and elevated.
            </p>
          </div>

          {/* Van Gogh Quote */}
          <blockquote 
            className="border-l-4 border-primary/40 pl-6 my-12 text-2xl md:text-3xl italic text-muted-foreground"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-quote"
          >
            "We dream our paint and we paint our dream."
            <footer className="text-base text-muted-foreground/70 mt-3 not-italic">
              — Vincent van Gogh
            </footer>
          </blockquote>

          <div className="prose prose-lg max-w-none text-foreground/80">
            <p className="text-lg leading-relaxed" data-testid="text-philosophy">
              This philosophy drives everything we do. We don't just teach editing techniques — we cultivate <em>editorial thinking</em>, 
              the mindset that transforms ordinary content into extraordinary experiences.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-card/40 border border-border/40 rounded-md p-8 text-center">
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <div className="text-4xl font-bold text-primary mb-2">{siteStats.community.totalMembers}+</div>
            <div className="text-muted-foreground">Active Members</div>
          </div>
          <div className="bg-card/40 border border-border/40 rounded-md p-8 text-center">
            <Target className="w-12 h-12 text-primary mx-auto mb-4" />
            <div className="text-4xl font-bold text-primary mb-2">{siteStats.community.projectsCompleted}+</div>
            <div className="text-muted-foreground">Projects Created</div>
          </div>
          <div className="bg-card/40 border border-border/40 rounded-md p-8 text-center">
            <Award className="w-12 h-12 text-primary mx-auto mb-4" />
            <div className="text-4xl font-bold text-primary mb-2">{siteStats.engagement.featuredEditors}</div>
            <div className="text-muted-foreground">Featured Editors</div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
