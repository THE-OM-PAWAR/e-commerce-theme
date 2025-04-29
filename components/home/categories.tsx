"use client";

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const categories = [
  {
    id: "dresses",
    name: "Dresses",
    href: "/collections/dresses",
  },
  {
    id: "tops",
    name: "Tops",
    href: "/collections/tops",
  },
  {
    id: "bottoms",
    name: "Bottoms",
    href: "/collections/bottoms",
  },
  {
    id: "outerwear",
    name: "Outerwear",
    href: "/collections/outerwear",
  },
  {
    id: "accessories",
    name: "Accessories",
    href: "/collections/accessories",
  },
];

const Categories = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([]);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!sectionRef.current) return;
    
    // Animate section title
    gsap.fromTo(
      ".category-title",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      }
    );
    
    // Animate category items
    categoryRefs.current.forEach((category, index) => {
      if (!category) return;
      
      gsap.fromTo(
        category,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.1 * index,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );
    });
  }, []);
  
  return (
    <section ref={sectionRef} className="py-20 container mx-auto px-4 lg:px-8">
      <h2 className="category-title text-3xl md:text-4xl font-bold text-center mb-12">
        Shop by Category
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {categories.map((category, index) => (
          <div
            key={category.id}
            ref={(el) => (categoryRefs.current[index] = el)}
            className="group relative overflow-hidden"
          >
            <Link 
              href={category.href}
              className="block group-hover:bg-primary/5 rounded-md p-8 md:p-10 text-center bg-secondary transition-colors duration-300 h-full"
            >
              <div className="flex flex-col items-center justify-center h-full">
                <h3 className="text-xl md:text-2xl font-bold mb-2">
                  {category.name}
                </h3>
                <span className="inline-block mt-2 text-sm text-muted-foreground group-hover:translate-x-1 transition-transform duration-300">
                  Explore →
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;