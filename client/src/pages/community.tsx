import { Button } from "@/components/ui/button";
import { Users, BookOpen, Handshake, TrendingUp, ExternalLink, MessageCircle } from "lucide-react";
import { socialLinks, siteStats } from "@/data/siteStats";

const features = [
  {
    icon: Users,
    title: "Vibrant Community",
    description: "Join over 1000 editors sharing techniques, feedback, and creative inspiration daily on Discord.",
    stat: `${siteStats.community.totalMembers}+ members`,
  },
  {
    icon: BookOpen,
    title: "Learn & Grow",
    description: "Access exclusive workshops, editing challenges, and mentorship from industry professionals.",
    stat: `${siteStats.engagement.workshopsHosted} workshops hosted`,
  },
  {
    icon: Handshake,
    title: "Collaborate",
    description: "Connect with brands, creators, and fellow editors for real projects and opportunities.",
    stat: `${siteStats.engagement.monthlyCollaborations} monthly collaborations`,
  },
  {
    icon: TrendingUp,
    title: "Showcase Your Work",
    description: "Participate in monthly challenges and competitions. Get featured, gain recognition, level up.",
    stat: `${siteStats.engagement.featuredEditors} editors featured`,
  },
];

export default function Community() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/30 mb-6">
            <MessageCircle className="w-10 h-10 text-primary" />
          </div>
          <h1 
            className="text-5xl md:text-6xl font-bold text-foreground mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-community-title"
          >
            Join the Movement
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Whether you're crafting viral reels or cinematic masterpieces, Curators is your creative home.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-card/40 border border-border/40 rounded-md p-8 hover-elevate transition-all duration-300"
              data-testid={`feature-${index}`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
              <div className="text-sm font-semibold text-primary ml-16">
                {feature.stat}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-card/40 border border-border/40 rounded-md p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Join?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with fellow editors, participate in challenges, and grow your skills in a supportive community.
          </p>
          <Button
            asChild
            size="lg"
            className="text-lg px-12 py-7"
            data-testid="button-join-community"
          >
            <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">
              JOIN OUR DISCORD
              <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <p className="mt-6 text-sm text-muted-foreground">
            Free to join. No gatekeeping. Just creativity.
          </p>
        </div>
      </div>
    </div>
  );
}
