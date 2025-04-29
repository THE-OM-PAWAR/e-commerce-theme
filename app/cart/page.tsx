"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/contexts/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, RefreshCw, ShoppingBag } from 'lucide-react';
import gsap from 'gsap';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart();
  const cartRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!cartRef.current) return;
    
    // Animate cart items on load
    gsap.fromTo(
      ".cart-item",
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        stagger: 0.1, 
        duration: 0.5, 
        ease: "power2.out" 
      }
    );
    
    // Animate summary section
    gsap.fromTo(
      ".cart-summary",
      { opacity: 0, x: 20 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.6, 
        delay: 0.3,
        ease: "power2.out" 
      }
    );
  }, []);
  
  const handleQuantityChange = (id: string, quantity: number) => {
    if (quantity < 1) return;
    updateQuantity(id, quantity);
  };
  
  // Animation for removing items
  const handleRemoveItem = (id: string, el: HTMLDivElement) => {
    gsap.to(el, {
      opacity: 0,
      height: 0,
      marginBottom: 0,
      padding: 0,
      duration: 0.5,
      ease: "power2.inOut",
      onComplete: () => removeItem(id)
    });
  };
  
  return (
    <div ref={cartRef} className="pt-32 pb-20 container mx-auto px-4 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      {items.length === 0 ? (
        <div className="text-center py-12">
          <div className="inline-flex justify-center items-center w-20 h-20 bg-secondary rounded-full mb-4">
            <ShoppingBag size={36} className="text-muted-foreground" />
          </div>
          <h2 className="text-xl font-medium mb-4">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Button asChild>
            <Link href="/">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="border-b pb-4 mb-6 hidden md:grid grid-cols-12 gap-4">
              <div className="col-span-6">
                <span className="font-medium">Product</span>
              </div>
              <div className="col-span-2 text-center">
                <span className="font-medium">Quantity</span>
              </div>
              <div className="col-span-2 text-center">
                <span className="font-medium">Price</span>
              </div>
              <div className="col-span-2 text-right">
                <span className="font-medium">Total</span>
              </div>
            </div>
            
            {items.map((item) => (
              <div 
                key={`${item.id}-${item.size}-${item.color}`}
                className="cart-item flex flex-col md:grid md:grid-cols-12 gap-4 mb-6 pb-6 border-b"
                ref={(el) => {
                  if (el) {
                    el.dataset.itemId = item.id;
                  }
                }}
              >
                {/* Product Image and Info */}
                <div className="md:col-span-6 flex gap-4">
                  <div className="relative w-20 h-24 bg-secondary flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 80px, 80px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mb-1">
                      Size: {item.size} | Color: {item.color}
                    </p>
                    <button 
                      className="text-sm text-muted-foreground hover:text-destructive flex items-center gap-1 md:hidden"
                      onClick={() => {
                        const el = document.querySelector(`[data-item-id="${item.id}"]`) as HTMLDivElement;
                        if (el) handleRemoveItem(item.id, el);
                      }}
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
                
                {/* Quantity */}
                <div className="md:col-span-2 flex items-center justify-between md:justify-center">
                  <span className="md:hidden">Quantity:</span>
                  <div className="flex items-center border rounded-md">
                    <button
                      className="px-3 py-1 border-r"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                      className="w-12 text-center border-none"
                    />
                    <button
                      className="px-3 py-1 border-l"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                
                {/* Price */}
                <div className="md:col-span-2 flex items-center justify-between md:justify-center">
                  <span className="md:hidden">Price:</span>
                  <span>${item.price.toFixed(2)}</span>
                </div>
                
                {/* Total and Remove */}
                <div className="md:col-span-2 flex items-center justify-between md:justify-end">
                  <span className="md:hidden">Total:</span>
                  <div className="flex items-center gap-4">
                    <span className="font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button 
                      className="text-muted-foreground hover:text-destructive hidden md:block"
                      onClick={() => {
                        const el = document.querySelector(`[data-item-id="${item.id}"]`) as HTMLDivElement;
                        if (el) handleRemoveItem(item.id, el);
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="flex justify-between items-center mt-6">
              <Button 
                variant="outline" 
                className="flex items-center gap-2"
                onClick={clearCart}
              >
                <RefreshCw size={16} /> Clear Cart
              </Button>
              <Button asChild variant="outline">
                <Link href="/">Continue Shopping</Link>
              </Button>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="cart-summary bg-secondary/20 p-6 rounded-md">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>
              
              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
              
              <Button className="w-full">
                Proceed to Checkout
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}