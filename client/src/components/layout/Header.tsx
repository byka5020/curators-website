import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { MobileNav } from "./MobileNav";
import { Link } from "wouter";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Brand */}
          <Link href="/">
            <span className="text-2xl font-bold text-primary hover-elevate transition-all duration-300 cursor-pointer" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="link-brand">
              CURATORS
            </span>
          </Link>

          {/* Hamburger Menu Button */}
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsMenuOpen(true)}
            className="text-foreground"
            data-testid="button-menu-toggle"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNav isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
