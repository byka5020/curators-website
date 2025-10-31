import { Button } from "@/components/ui/button";
import { Trophy, Calendar, DollarSign, Users, ArrowRight } from "lucide-react";
import { siteStats, socialLinks } from "@/data/siteStats";
import galleryHero from "@assets/501a3423af1aef06a5542c8cc008949d_1761566269222.jpg";

export default function Championship() {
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
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-championship-title"
          >
            Short Editing Championship
          </h1>
          <p className="text-lg sm:text-xl text-foreground/80 italic" style={{ fontFamily: 'Playfair Display, serif' }}>
            Compete. Showcase. Win.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <div className="bg-black py-20 px-4">
        <div className="max-w-6xl mx-auto">

        {/* Key Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-card/40 border border-border/40 rounded-md p-6 text-center">
            <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-sm text-muted-foreground mb-1">Edition</div>
            <div className="text-2xl font-bold text-foreground">#{siteStats.championship.currentEdition}</div>
          </div>
          <div className="bg-card/40 border border-border/40 rounded-md p-6 text-center">
            <DollarSign className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-sm text-muted-foreground mb-1">Prize Pool</div>
            <div className="text-2xl font-bold text-foreground">{siteStats.championship.prizePool}</div>
          </div>
          <div className="bg-card/40 border border-border/40 rounded-md p-6 text-center">
            <Users className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-sm text-muted-foreground mb-1">Participants</div>
            <div className="text-2xl font-bold text-foreground">{siteStats.championship.totalParticipants}+</div>
          </div>
          <div className="bg-card/40 border border-border/40 rounded-md p-6 text-center">
            <Trophy className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-sm text-muted-foreground mb-1">Categories</div>
            <div className="text-2xl font-bold text-foreground">{siteStats.championship.categories}</div>
          </div>
        </div>

        {/* About Championship */}
        <div className="space-y-8 mb-16">
          <div className="bg-card/40 border border-border/40 rounded-md p-8">
            <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              What is the Championship?
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed mb-4">
              The Curators Short Editing Championship is our flagship event where editors from across Mongolia and beyond 
              compete in various categories. From viral social media content to cinematic storytelling, this is where 
              editing excellence meets recognition.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Each edition features new themes, guest judges from the industry, and opportunities to network with 
              brands and creators looking for talented editors.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Competition Categories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {["Social Media Reels", "Cinematic Storytelling", "Music Videos", "Commercial Edits"].map((category, index) => (
                <div key={index} className="bg-card/40 border border-border/40 rounded-md p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{category}</h3>
                  <p className="text-muted-foreground">Showcase your skills in this category and compete for prizes.</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-b from-primary/10 to-transparent border border-primary/30 rounded-md p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Compete?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our Discord community to get notified about upcoming championship dates, rules, and registration details.
          </p>
          <Button
            asChild
            size="lg"
            className="text-lg px-12 py-7"
            data-testid="button-register"
          >
            <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">
              JOIN COMMUNITY
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
        </div>
      </div>
    </div>
  );
}
