import { useRef } from "react";
import galleryBg2 from "@assets/ac23f5388e98da6184aa94e256622125_1761563180255.jpg";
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

interface GallerySectionProps {
  sectionRef: (el: HTMLElement | null) => void;
}

export function GallerySection({ sectionRef }: GallerySectionProps) {
  const galleryRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      id="gallery" 
      className="py-20 md:py-32 px-4 relative section-fade z-10"
      ref={sectionRef}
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
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-gallery-title"
          >
            The Gallery
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-gallery-description">
            Curated works celebrating the artistry of digital editing. Each piece represents the creative vision 
            behind viral content — the invisible hand that turns raw footage into unforgettable moments.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="gallery-frame group relative bg-card border-4 border-primary/20 rounded-sm cursor-pointer transition-all duration-500 hover:border-primary/60 hover:shadow-[0_0_30px_rgba(255,200,87,0.4)] hover:scale-[1.02]"
              style={{ willChange: 'transform, box-shadow' }}
              data-testid={`gallery-frame-${index}`}
            >
              {/* Golden museum frame effect */}
              <div className="absolute inset-0 border-2 border-primary/40 pointer-events-none z-10 rounded-sm group-hover:border-primary/80 transition-all duration-500" />
              
              {/* Image container */}
              <div className="aspect-[4/3] relative overflow-hidden bg-background/5">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-all duration-700"
                  style={{ filter: 'brightness(1)' }}
                  onMouseEnter={(e) => e.currentTarget.style.filter = 'brightness(1.15)'}
                  onMouseLeave={(e) => e.currentTarget.style.filter = 'brightness(1)'}
                  data-testid={`gallery-image-${index}`}
                />
                
                {/* Hover golden glow overlay */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-500 pointer-events-none" />
                
                {/* Museum spotlight effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60 group-hover:to-background/30 transition-all duration-700" />
              </div>

              {/* Elegant caption */}
              <div className="p-4 bg-card/80">
                <p className="text-xs md:text-sm text-muted-foreground text-center font-light italic" data-testid={`gallery-caption-${index}`}>
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Note */}
        <div className="mt-16 text-center">
          <p className="text-sm md:text-base text-muted-foreground/80 italic max-w-2xl mx-auto" data-testid="text-gallery-note">
            "Every frame, a brushstroke. Every edit, a decision that shapes how millions experience a story."
          </p>
        </div>
      </div>
    </section>
  );
}
