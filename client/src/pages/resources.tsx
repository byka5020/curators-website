import { Book, Video, Wrench, FileText } from "lucide-react";

const resources = [
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step guides covering editing techniques, software tutorials, and creative workflows.",
    items: ["Beginner Fundamentals", "Advanced Techniques", "Software Masterclasses", "Creative Effects"],
  },
  {
    icon: Book,
    title: "Editing Guides",
    description: "Comprehensive written guides and best practices for various editing styles and platforms.",
    items: ["Social Media Editing", "Cinematic Storytelling", "Color Grading", "Audio Design"],
  },
  {
    icon: Wrench,
    title: "Tools & Plugins",
    description: "Curated collection of essential software, plugins, and resources for editors.",
    items: ["Recommended Software", "Essential Plugins", "Asset Libraries", "Workflow Tools"],
  },
  {
    icon: FileText,
    title: "Templates & Presets",
    description: "Download professional templates, presets, and project files to accelerate your workflow.",
    items: ["Premiere Presets", "After Effects Templates", "Color LUTs", "Sound Effects"],
  },
];

export default function Resources() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/30 mb-6">
            <Book className="w-10 h-10 text-primary" />
          </div>
          <h1 
            className="text-5xl md:text-6xl font-bold text-foreground mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="text-resources-title"
          >
            Resources
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to level up your editing skills
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {resources.map((resource, index) => (
            <div 
              key={index}
              className="bg-card/40 border border-border/40 rounded-md p-8 hover-elevate transition-all duration-300"
              data-testid={`resource-${index}`}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
                  <resource.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{resource.title}</h3>
                  <p className="text-muted-foreground">{resource.description}</p>
                </div>
              </div>
              <ul className="space-y-2 ml-16">
                {resource.items.map((item, i) => (
                  <li key={i} className="text-foreground/80 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Coming Soon Notice */}
        <div className="text-center bg-gradient-to-b from-primary/10 to-transparent border border-primary/30 rounded-md p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            More Resources Coming Soon
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're constantly adding new tutorials, guides, and tools to help you grow as an editor. 
            Join our Discord to get notified when new resources are available.
          </p>
        </div>
      </div>
    </div>
  );
}
