"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Search, 
  ShoppingBag,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/cart-context';
import { MainNav } from './main-nav';
import { SearchBar } from './search-bar';
import gsap from 'gsap';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { totalItems, toggleCart } = useCart();
  const pathname = usePathname();
  
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // GSAP animations for menu
  useEffect(() => {
    if (!menuRef.current) return;
    
    if (isMenuOpen) {
      // Animation for opening the menu
      gsap.fromTo(
        menuRef.current,
        { y: "-100%" },
        { y: 0, duration: 0.6, ease: "power3.out" }
      );
      
      // Animate menu items
      gsap.fromTo(
        ".menu-item",
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.1, 
          delay: 0.2,
          ease: "power2.out" 
        }
      );
      
      // Disable body scroll
      document.body.style.overflow = 'hidden';
    } else {
      // Animation for closing the menu
      gsap.to(menuRef.current, { 
        y: "-100%", 
        duration: 0.5, 
        ease: "power3.in" 
      });
      
      // Re-enable body scroll
      document.body.style.overflow = '';
    }
  }, [isMenuOpen]);
  
  // Handle route change - close menu and search
  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);
  
  // Button hover animations
  const handleButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1.1,
      duration: 0.3,
      ease: "power1.out"
    });
  };
  
  const handleButtonLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.3,
      ease: "power1.out"
    });
  };
  
  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out",
      isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-50 mr-auto">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">ELEGANZA</h1>
          </Link>
          
          {/* Desktop Navigation - hidden on mobile */}
          <div className="hidden md:flex items-center space-x-6">
            <MainNav isHeader={true} />
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center ml-auto md:ml-0 gap-2">
            {/* Search Button */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              {isSearchOpen ? <X size={20} /> : <Search size={20} />}
            </Button>
            
            {/* Cart Button */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={toggleCart}
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Button>
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden relative"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
        
        {/* Search Panel */}
        <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        
        {/* Full-screen Menu */}
        <div 
          ref={menuRef}
          className={cn(
            "fixed inset-0 top-0 left-0 w-full h-screen bg-white/95 z-40 flex flex-col items-center justify-center transform -translate-y-full",
            isMenuOpen ? "block" : "hidden"
          )}
        >
          <div className="container px-4 py-10 flex flex-col gap-8 items-center justify-center">
            <MainNav isHeader={false} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;