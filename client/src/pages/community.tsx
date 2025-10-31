import { Button } from "@/components/ui/button";
import { BookOpen, Users, DollarSign, Trophy, ExternalLink, Info } from "lucide-react";
import { siteStats, socialLinks } from "@/data/siteStats";
import { useState, useEffect } from "react";
import communityBg from "@assets/7e6e6a6655a8f7296de6ce8a8b74f3c1_1761910884910.jpg";

const editorLevels = [
  { number: "1", name: "Overlayer", description: "Beginner editors learning rhythm and timing." },
  { number: "2", name: "Editor", description: "Edits using simple apps with clarity and purpose." },
  { number: "3", name: "Curator", description: "Advanced short-form editor mastering story and flow." },
  { number: "4", name: "Composer", description: "Long-form, complex edits blending emotion and pace." },
  { number: "5", name: "Designer", description: "Animation, motion graphics, and artistic visual identity." },
];

const features = [
  {
    icon: BookOpen,
    title: "Learn & Grow",
    description: "Exclusive courses, workshops, and live mentorship.",
  },
  {
    icon: Users,
    title: "Collaborate",
    description: "Partner with editors, creators, and influencers.",
  },
  {
    icon: DollarSign,
    title: "Earn",
    description: "Access client jobs and monetization systems.",
  },
  {
    icon: Trophy,
    title: "Showcase",
    description: "Participate in challenges like the Short Editing Championship.",
  },
];

export default function Community() {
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
            backgroundImage: `url(${communityBg})`,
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
            data-testid="text-community-title"
          >
            THE COMMUNITY
          </h1>

          {/* Subtitle */}
          <p 
            className="text-base sm:text-lg md:text-xl text-foreground/90 font-light italic"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-community-subtitle"
          >
            Where creativity becomes a craft.
          </p>
        </div>
        )}
      </section>

      {/* Content Section - Black Background */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-5xl mx-auto space-y-20">
          
          {/* Intro Paragraph */}
          <div className="max-w-4xl mx-auto">
            <p 
              className="text-lg md:text-xl leading-relaxed text-foreground/85 text-center"
              data-testid="text-intro"
            >
              Curators is more than a network of editors — it's a living gallery of creative minds.
              Here, learning, collaboration, and discipline come together to shape the next generation of storytellers.
            </p>
          </div>

          {/* Levels Block */}
          <div>
            {/* Golden Divider */}
            <div className="flex justify-center mb-12">
              <div className="w-24 h-0.5 bg-primary/40" />
            </div>

            <h2 
              className="text-3xl md:text-4xl font-bold text-center text-primary mb-12"
              style={{ fontFamily: 'Playfair Display, serif' }}
              data-testid="text-levels-heading"
            >
              Five Levels of Editors
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Left Column - Description */}
              <div className="flex items-center">
                <p className="text-lg leading-relaxed text-foreground/85">
                  Our structure defines growth. Every level represents a deeper understanding of visual storytelling — from first edit to artistic mastery.
                </p>
              </div>

              {/* Right Column - Levels List */}
              <div className="space-y-6">
                {editorLevels.map((level) => (
                  <div 
                    key={level.number}
                    className="flex gap-4"
                    data-testid={`level-${level.number}`}
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">{level.number}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">{level.name}</h3>
                      <p className="text-sm text-muted-foreground">{level.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Feature Block */}
          <div>
            {/* Golden Divider */}
            <div className="flex justify-center mb-12">
              <div className="w-24 h-0.5 bg-primary/40" />
            </div>

            <h2 
              className="text-3xl md:text-4xl font-bold text-center text-primary mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
              data-testid="text-features-heading"
            >
              What Members Gain
            </h2>
            <p 
              className="text-lg text-center text-muted-foreground mb-12"
              data-testid="text-features-subheading"
            >
              Inside the Curators ecosystem.
            </p>

            {/* 4-Block Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="text-center p-8"
                  data-testid={`feature-${index}`}
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
                      <feature.icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics Block */}
          <div className="text-center space-y-6">
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 text-lg md:text-xl font-semibold">
              <span className="text-primary" data-testid="stat-members">{siteStats.community.totalMembers}+ Members</span>
              <span className="text-muted-foreground">|</span>
              <span className="text-primary" data-testid="stat-editors">{siteStats.community.activeEditors}+ Active Editors</span>
              <span className="text-muted-foreground">|</span>
              <span className="text-primary" data-testid="stat-reach">50M+ Total Reach</span>
            </div>
            <p className="text-base text-muted-foreground italic">
              A digital nation of editors — connected through Discord, bonded through creation.
            </p>
          </div>

          {/* Golden Divider */}
          <div className="flex justify-center">
            <div className="w-24 h-0.5 bg-primary/40" />
          </div>

          {/* CTA Block */}
          <div className="text-center space-y-8">
            <p 
              className="text-xl md:text-2xl text-foreground/90 italic"
              style={{ fontFamily: 'Playfair Display, serif' }}
              data-testid="text-cta"
            >
              Join our movement. Edit your mind. Curate your craft.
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
                data-testid="button-learn-more"
              >
                <a href="/about">
                  Learn More
                  <Info className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
