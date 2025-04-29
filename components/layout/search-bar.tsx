"use client";

import { useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchBar({ isOpen, onClose }: SearchBarProps) {
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    if (!searchRef.current) return;
    
    if (isOpen) {
      // Animation for opening
      gsap.fromTo(
        searchRef.current,
        { 
          y: -20, 
          opacity: 0 
        },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.3, 
          ease: "power2.out",
          onComplete: () => {
            // Focus the input after animation completes
            inputRef.current?.focus();
          }
        }
      );
    } else {
      // Animation for closing
      gsap.to(searchRef.current, { 
        y: -20, 
        opacity: 0, 
        duration: 0.2, 
        ease: "power2.in" 
      });
    }
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  return (
    <div 
      ref={searchRef}
      className="absolute top-full left-0 right-0 bg-white shadow-md p-4 w-full z-30"
    >
      <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
        <Input
          ref={inputRef}
          type="search"
          placeholder="Search products..."
          className="flex-1 focus-visible:ring-1"
        />
        <Button 
          type="button" 
          variant="ghost" 
          size="icon" 
          onClick={onClose}
        >
          <X size={20} />
        </Button>
      </form>
    </div>
  );
}