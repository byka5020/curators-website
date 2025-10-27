import { useState, useEffect, useRef } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { Footer } from "@/components/sections/Footer";
import { ChampionshipModal } from "@/components/modals/ChampionshipModal";
import galleryBg1 from "@assets/448c1a73172350a12b5fcfdf5b9ede06_1761563180255.jpg";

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
      <HeroSection 
        scrollY={scrollY} 
        onChampionshipClick={() => setChampionshipOpen(true)} 
      />

      {/* Gallery Section */}
      <GallerySection sectionRef={handleSectionRef(0)} />

      {/* About Section */}
      <AboutSection sectionRef={handleSectionRef(1)} />

      {/* Community Section */}
      <CommunitySection sectionRef={handleSectionRef(2)} />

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

        .gallery-frame {
          will-change: transform;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }

        html {
          scroll-behavior: smooth;
        }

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
