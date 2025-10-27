import { useState, useEffect, useRef } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { Footer } from "@/components/sections/Footer";
import { ChampionshipModal } from "@/components/modals/ChampionshipModal";

export default function Home() {
  const [championshipOpen, setChampionshipOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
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

  const handleSectionRef = (index: number) => (el: HTMLElement | null) => {
    sectionsRef.current[index] = el;
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden relative">
      {/* Hero Section with Full Gallery Background */}
      <HeroSection 
        scrollY={scrollY} 
        onChampionshipClick={() => setChampionshipOpen(true)} 
      />

      {/* About Section */}
      <AboutSection sectionRef={handleSectionRef(0)} />

      {/* Community Section */}
      <CommunitySection sectionRef={handleSectionRef(1)} />

      {/* Footer */}
      <Footer />

      {/* Championship Modal */}
      <ChampionshipModal 
        open={championshipOpen} 
        onOpenChange={setChampionshipOpen} 
      />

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

        .section-fade {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .section-fade.section-visible {
          opacity: 1;
          transform: translateY(0);
        }

        html {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-title,
          .hero-slogan,
          .hero-quote,
          .hero-button,
          .section-fade {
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
