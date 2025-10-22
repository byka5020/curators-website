# Curators Community Landing Page - Design Guidelines

## Design Approach
**Reference-Based Approach**: Art museum/gallery aesthetic inspired by institutions like the MoMA, Louvre, and Guggenheim digital experiences, combined with modern creative portfolio sites like Behance and Awwwards-winning projects. The design should evoke the feeling of entering a prestigious art gallery showcasing digital creativity.

## Core Design Principles
1. **Museum Ambiance**: Dark, dramatic spaces with strategic lighting on displayed works
2. **Cinematic Experience**: Smooth transitions, parallax effects, and visual storytelling
3. **Minimalist Luxury**: Clean layouts with elegant golden accents and refined details
4. **Complete & Purposeful**: Every section, frame, and button serves a clear function

---

## Color Palette

### Primary Colors
- **Deep Navy Blue**: 213 77% 16% (main backgrounds, canvas)
- **Golden Yellow**: 42 100% 67% (CTAs, accents, frame highlights)
- **Soft Gray**: 0 0% 90% (secondary text, dividers)
- **Rich Burgundy**: 351 51% 36% (accent lines, section separators)

### Dark Mode Implementation
All sections use dark backgrounds (deep navy) with golden spotlights and warm accent lighting to simulate gallery atmosphere. Text is soft gray with golden highlights for emphasis.

---

## Typography

### Font Families
- **Headings**: Playfair Display (serif, elegant, museum-quality)
- **Body Text**: Inter (primary) or Lato (fallback)
- **Buttons/CTAs**: Montserrat (bold, all caps for emphasis)

### Type Scale
- **Hero Title**: 72-96px (desktop), 48-56px (mobile) - Playfair Display
- **Section Headings**: 48-60px (desktop), 36-42px (mobile)
- **Subheadings**: 24-32px
- **Body Text**: 16-18px with 1.6-1.8 line height
- **Button Text**: 14-16px, uppercase, letter-spacing: 2px

---

## Layout System

### Spacing Units
Use Tailwind spacing: **4, 8, 12, 16, 20, 24, 32** for consistency
- Section padding: `py-20` to `py-32` (desktop), `py-12` to `py-16` (mobile)
- Component gaps: `gap-8` to `gap-12`
- Golden frame spacing: `p-4` internal padding, `gap-6` between frames

### Container Widths
- Full-width sections: `w-full` with inner `max-w-7xl`
- Content sections: `max-w-6xl`
- Text-heavy content: `max-w-4xl`

---

## Component Library

### 1. Hero Section
- Full viewport height (100vh)
- Centered content with dark gallery background image
- Large "CURATORS" title in Playfair Display with golden glow effect
- Slogan beneath: "Edit mind, not video." in lighter weight
- Van Gogh quote in elegant italics below
- Single golden CTA button: "JOIN COMMUNITY" with glow hover effect
- Subtle vignette overlay darkening edges

### 2. Championship Banner
- Sticky or prominent banner near top
- Text: "Coming: Short Editing Championship" in Montserrat
- Clickable with "LEARN MORE" button
- Expands to reveal: 3 rounds structure, 100 reels detail, mission statement, sponsor benefits
- Uses burgundy accent line separators
- "BECOME A SPONSOR" secondary button

### 3. Gallery Wall Section
- 6-9 golden ornate frames arranged asymmetrically (museum wall layout)
- Frames contain:
  - Van Gogh-inspired abstract art pieces
  - Editing-themed graphics (film strips, play buttons, creative tools)
  - Vintage portrait silhouettes in navy/golden tones
  - Typography art featuring editing quotes
  - Abstract geometric patterns in brand colors
- Each frame: 2-3px golden border, subtle inner shadow
- Hover effects: gentle 1.05x scale, golden spotlight glow, increased shadow depth
- Parallax scrolling: frames move at different speeds
- Dark wall texture background with subtle grain

### 4. About Section
- Title: "A gallery of creativity, discipline, and motion" (Playfair Display)
- Mission statement paragraph with generous line height
- Community stats in golden highlighted boxes: "3,000 Members" "50 Niche Editors"
- Vision: "→ 10,000 Members, 200 Top Editors"
- Burgundy horizontal divider line
- "JOIN US NOW" golden button

### 5. Community Benefits
- Grid layout: 2x2 on desktop, single column mobile
- Each benefit card:
  - Icon (minimal, golden)
  - Heading in Playfair Display
  - Description text
  - Subtle hover state with burgundy underline
- Benefits: Tutorials, Challenges, Collaboration, Monetization
- "EXPLORE COMMUNITY" button at bottom

### 6. Sponsor Value Section
- Dark background with burgundy accent border
- Headline: "For Sponsors & Partners"
- Value proposition: "100 different reels about your product from 100 accounts"
- Engagement metrics and creative potential
- "PARTNER WITH US" golden outlined button

### 7. Footer
- Gold-on-navy elegant layout
- Navigation links: About | Community | Events | Contact (horizontal)
- Social media icon row: Discord, Facebook, TikTok, Instagram (all functional)
- Copyright: "Curators © 2025 — A Gallery of Modern Creativity"
- Thin golden top border

---

## Animations & Interactions

### Scroll Animations
- Fade-in on scroll for sections (opacity 0 → 1)
- Gallery frames parallax at 0.5x-0.8x scroll speed
- Smooth scroll behavior for anchor links

### Hover States
- Buttons: golden glow intensifies, slight scale (1.02x)
- Gallery frames: zoom 1.05x, spotlight effect, shadow depth increases
- Links: golden underline slides in from left

### Page Load
- Hero content fades in sequentially (title → slogan → quote → button)
- Gallery frames animate in with staggered delays

---

## Images

### Hero Background
Large, high-resolution dark art gallery interior image featuring:
- Dimly lit gallery space with spotlights on walls
- Dark navy/black tones with warm golden accent lighting
- Subtle depth and perspective
- Slight blur/vignette for text readability overlay

### Gallery Frame Content (9 images needed)
1. Van Gogh "Starry Night" inspired abstract in navy/gold
2. Film strip graphic with golden highlights
3. Vintage portrait silhouette with burgundy accent
4. Typography art: "Edit mind, not video" in artistic layout
5. Geometric abstract pattern (circles/triangles) in brand colors
6. Creative tool icons (pen, brush, scissors) arranged artistically
7. Abstract wave/motion graphic suggesting video editing
8. Minimalist landscape in navy/gold/burgundy tones
9. Artistic rendering of play button with golden rays

All gallery images should maintain 3:4 or 4:5 portrait orientation, consistent with traditional gallery artwork framing.

---

## Responsive Behavior

### Desktop (1024px+)
- Full parallax and animation effects
- 3-column gallery grid
- Side-by-side layouts for benefits

### Tablet (768-1023px)
- 2-column gallery grid
- Reduced parallax intensity
- Stacked benefit cards

### Mobile (<768px)
- Single column layouts
- Gallery frames in 1-2 column grid
- Simplified animations
- Hamburger menu if navigation exists
- Reduced vertical spacing (py-12 instead of py-24)

---

## Accessibility

- Minimum contrast ratio 4.5:1 for body text (soft gray on navy)
- Focus states: golden outline on interactive elements
- Alt text for all gallery images
- Keyboard navigation for all buttons and links
- Smooth scroll with reduced motion option respected

---

## Brand Voice Integration

Every text element should embody:
- **Noble & Inspiring**: Elevated language befitting an art institution
- **Inclusive**: Welcoming all creators regardless of background
- **Thoughtful**: Philosophical depth in messaging about creativity
- **Professional**: Polished and refined presentation

Example copy tone: "Step into a gallery where minds are canvases and edits are brushstrokes. Here, creativity is not taught—it is discovered, nurtured, and celebrated."