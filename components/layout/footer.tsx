"use client";

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  Youtube,
  Send
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!footerRef.current) return;
    
    const footerElements = footerRef.current.querySelectorAll('.footer-animate');
    
    gsap.fromTo(
      footerElements,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom-=100",
          toggleActions: "play none none none"
        }
      }
    );
  }, []);
  
  return (
    <footer ref={footerRef} className="bg-white border-t pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand column */}
          <div className="footer-animate">
            <h3 className="text-lg font-semibold mb-4">ELEGANZA</h3>
            <p className="text-muted-foreground mb-6 max-w-xs">
              Modern, minimalist fashion for the contemporary woman. Elegance in simplicity.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-black transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-black transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-black transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-black transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          
          {/* Shop column */}
          <div className="footer-animate">
            <h3 className="text-lg font-semibold mb-4">Shop</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/collections/new-arrivals" className="text-muted-foreground hover:text-black transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/collections/bestsellers" className="text-muted-foreground hover:text-black transition-colors">
                  Bestsellers
                </Link>
              </li>
              <li>
                <Link href="/collections/sale" className="text-muted-foreground hover:text-black transition-colors">
                  Sale
                </Link>
              </li>
              <li>
                <Link href="/collections" className="text-muted-foreground hover:text-black transition-colors">
                  All Collections
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Company column */}
          <div className="footer-animate">
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-black transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-black transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-muted-foreground hover:text-black transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="text-muted-foreground hover:text-black transition-colors">
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Newsletter column */}
          <div className="footer-animate">
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-muted-foreground mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
              />
              <Button type="submit" size="icon">
                <Send size={16} />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t footer-animate">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Eleganza. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/terms" className="text-muted-foreground hover:text-black transition-colors">
                Terms of Service
              </Link>
              <Link href="/privacy" className="text-muted-foreground hover:text-black transition-colors">
                Privacy Policy
              </Link>
              <Link href="/shipping" className="text-muted-foreground hover:text-black transition-colors">
                Shipping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;