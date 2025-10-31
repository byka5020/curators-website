import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { menuItems, socialLinks } from "@/data/siteStats";
import { ExternalLink } from "lucide-react";
import { SiDiscord, SiFacebook, SiTiktok, SiInstagram } from "react-icons/si";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [location] = useLocation();

  const handleNavClick = () => {
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-80 overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-2xl text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
            CURATORS
          </SheetTitle>
          <SheetDescription>
            Navigate through our creative community
          </SheetDescription>
        </SheetHeader>

        <div className="mt-8 space-y-6">
          {/* Navigation Menu */}
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  onClick={handleNavClick}
                  className={`block px-4 py-3 rounded-md text-base font-medium transition-all duration-200 hover-elevate ${
                    location === item.path
                      ? "bg-primary/10 text-primary border-l-4 border-primary"
                      : "text-foreground/80 hover:bg-accent/50"
                  }`}
                  data-testid={`nav-link-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* Join Community CTA */}
          <div className="pt-6 border-t border-border/40">
            <Button
              asChild
              className="w-full"
              size="lg"
              data-testid="button-nav-join"
            >
              <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer" onClick={handleNavClick}>
                JOIN COMMUNITY
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="pt-4">
            <p className="text-sm text-muted-foreground mb-3">Follow Us</p>
            <div className="flex gap-4">
              <a
                href={socialLinks.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-social-discord"
              >
                <SiDiscord className="h-6 w-6" />
              </a>
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-social-facebook"
              >
                <SiFacebook className="h-6 w-6" />
              </a>
              <a
                href={socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-social-tiktok"
              >
                <SiTiktok className="h-6 w-6" />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-social-instagram"
              >
                <SiInstagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
