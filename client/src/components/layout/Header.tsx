import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { MobileNav } from "./MobileNav";
import { Link } from "wouter";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
        <div className="container mx-auto px-4 py-4 flex items-center justify-end">
          {/* Hamburger Menu Button - Only element in header */}
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsMenuOpen(true)}
            className="bg-black/40 backdrop-blur-sm hover:bg-black/60"
            data-testid="button-menu-toggle"
          >
            <Menu className="h-6 w-6 text-primary" />
          </Button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNav isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
