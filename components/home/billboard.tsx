"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';

type BillboardItem = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  buttonText: string;
  buttonLink: string;
};

const billboardData: BillboardItem[] = [
  {
    id: '1',
    title: 'Spring Collection',
    subtitle: 'Discover our new season essentials',
    image: 'https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=1920',
    buttonText: 'Shop Now',
    buttonLink: '/collections/spring',
  },
  {
    id: '2',
    title: 'Minimalist Elegance',
    subtitle: 'Simple silhouettes, sophisticated style',
    image: 'https://images.pexels.com/photos/6045221/pexels-photo-6045221.jpeg?auto=compress&cs=tinysrgb&w=1920',
    buttonText: 'Explore',
    buttonLink: '/collections/minimalist',
  },
  {
    id: '3',
    title: 'Summer Essentials',
    subtitle: 'Lightweight fabrics for warm days',
    image: 'https://images.pexels.com/photos/5560019/pexels-photo-5560019.jpeg?auto=compress&cs=tinysrgb&w=1920',
    buttonText: 'View Collection',
    buttonLink: '/collections/summer',
  },
];

const Billboard = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const billboardRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  
  // GSAP animations on mount
  useEffect(() => {
    if (!billboardRef.current) return;
    
    // Animate the billboard container on mount
    gsap.fromTo(
      billboardRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: "power2.out" }
    );
    
    // Initial slide animation
    animateSlide(activeIndex);
  }, []);
  
  // Handle slide change
  useEffect(() => {
    animateSlide(activeIndex);
    
    // Auto advance slides every 6 seconds
    const timer = setTimeout(() => {
      goToNextSlide();
    }, 6000);
    
    return () => clearTimeout(timer);
  }, [activeIndex]);
  
  const animateSlide = (index: number) => {
    // Hide all slides
    slideRefs.current.forEach((slide, i) => {
      if (!slide) return;
      
      if (i === index) {
        // Show active slide
        gsap.to(slide, { opacity: 1, duration: 1, ease: "power2.inOut" });
      } else {
        // Hide inactive slides
        gsap.to(slide, { opacity: 0, duration: 1, ease: "power2.inOut" });
      }
    });
    
    // Animate the active slide's text
    if (textRefs.current[index]) {
      const textElements = textRefs.current[index]?.querySelectorAll('.animate-text');
      
      gsap.fromTo(
        textElements,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.1, 
          duration: 0.8, 
          ease: "power2.out",
          delay: 0.2
        }
      );
    }
  };
  
  const goToPrevSlide = () => {
    setActiveIndex((prev) => 
      prev === 0 ? billboardData.length - 1 : prev - 1
    );
  };
  
  const goToNextSlide = () => {
    setActiveIndex((prev) => 
      prev === billboardData.length - 1 ? 0 : prev + 1
    );
  };
  
  return (
    <div 
      ref={billboardRef}
      className="relative w-full h-[80vh] overflow-hidden"
    >
      {/* Slides */}
      {billboardData.map((item, index) => (
        <div
          key={item.id}
          ref={(el) => (slideRefs.current[index] = el)}
          className="absolute inset-0 w-full h-full"
          style={{ opacity: index === activeIndex ? 1 : 0 }}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="100vw"
              priority={index === 0}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
          
          {/* Content */}
          <div 
            ref={(el) => (textRefs.current[index] = el)}
            className="relative z-10 flex flex-col items-center justify-center h-full text-white container mx-auto px-4"
          >
            <h2 className="animate-text text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-center">
              {item.title}
            </h2>
            <p className="animate-text text-lg md:text-xl text-center max-w-xl mb-8">
              {item.subtitle}
            </p>
            <Button 
              variant="sweep"
              className="animate-text bg-white text-black hover:bg-white/90 px-8 py-6 h-auto text-lg"
              asChild
            >
              <a href={item.buttonLink}>{item.buttonText}</a>
            </Button>
          </div>
        </div>
      ))}
      
      {/* Navigation */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-20">
        {billboardData.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-3 h-3 rounded-full ${
              index === activeIndex ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Arrow Navigation */}
      <button
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 transition"
        onClick={goToPrevSlide}
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      
      <button
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 transition"
        onClick={goToNextSlide}
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default Billboard;