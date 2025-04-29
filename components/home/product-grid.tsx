"use client";

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface ProductGridProps {
  title: string;
  description?: string;
  products: ProductType[];
}

const ProductGrid = ({ 
  title, 
  description, 
  products 
}: ProductGridProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const productRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { addItem } = useCart();
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!sectionRef.current) return;
    
    // Animate section heading
    gsap.fromTo(
      ".product-grid-title",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      }
    );
    
    // Animate products with staggered effect
    productRefs.current.forEach((product, index) => {
      if (!product) return;
      
      gsap.fromTo(
        product,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: 0.05 * index,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          }
        }
      );
    });
  }, []);
  
  // Mouse hover effect
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const image = e.currentTarget.querySelector('.product-image');
    const overlay = e.currentTarget.querySelector('.product-overlay');
    if (!image || !overlay) return;
    
    gsap.to(image, {
      scale: 1.05,
      duration: 0.5,
      ease: "power2.out"
    });
    
    gsap.to(overlay, {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: "power2.out"
    });
  };
  
  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const image = e.currentTarget.querySelector('.product-image');
    const overlay = e.currentTarget.querySelector('.product-overlay');
    if (!image || !overlay) return;
    
    gsap.to(image, {
      scale: 1,
      duration: 0.5,
      ease: "power2.out"
    });
    
    gsap.to(overlay, {
      opacity: 0,
      y: 10,
      duration: 0.3,
      ease: "power2.out"
    });
  };
  
  const handleAddToCart = (product: ProductType) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.salePrice || product.price,
      image: product.images[0],
      quantity: 1,
      size: product.sizes[0],
      color: product.colors[0]
    });
  };
  
  return (
    <section 
      ref={sectionRef}
      className="py-20 container mx-auto px-4 lg:px-8"
    >
      <div className="mb-10">
        <h2 className="product-grid-title text-3xl font-bold mb-3">
          {title}
        </h2>
        {description && (
          <p className="product-grid-title text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {products.map((product, index) => (
          <div
            key={product.id}
            ref={(el) => (productRefs.current[index] = el)}
            className="group relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Link href={`/product/${product.id}`}>
              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden mb-3 bg-secondary">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover product-image"
                />
                
                {/* Quick View Overlay */}
                <div className="product-overlay absolute inset-0 bg-black/10 opacity-0 translate-y-2 flex flex-col items-center justify-center gap-3 transition-all duration-300">
                  <span className="text-white bg-black/70 px-4 py-2 text-sm">
                    Quick View
                  </span>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="bg-white hover:bg-white/90"
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToCart(product);
                    }}
                  >
                    <ShoppingCart size={18} />
                  </Button>
                </div>
                
                {/* Sale Badge */}
                {product.salePrice && (
                  <div className="absolute top-2 left-2 bg-black text-white px-2 py-1 text-xs">
                    Sale
                  </div>
                )}
              </div>
              
              {/* Product Details */}
              <h3 className="text-sm font-medium">{product.name}</h3>
              <div className="flex items-center gap-2">
                {product.salePrice ? (
                  <>
                    <p className="text-sm font-medium">${product.salePrice.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground line-through">${product.price.toFixed(2)}</p>
                  </>
                ) : (
                  <p className="text-sm">${product.price.toFixed(2)}</p>
                )}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;