"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type NavItem = {
  title: string;
  href: string;
};

const navItems: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "New Arrivals",
    href: "/collections/new-arrivals",
  },
  {
    title: "Collections",
    href: "/collections",
  },
  {
    title: "Sale",
    href: "/collections/sale",
  },
  {
    title: "About",
    href: "/about",
  },
];

interface MainNavProps {
  isHeader: boolean;
}

export function MainNav({ isHeader }: MainNavProps) {
  const pathname = usePathname();
  
  // Different styling for header nav vs fullscreen menu
  const linkClasses = isHeader
    ? "relative text-sm font-medium transition-colors hover:text-primary group px-3 py-2"
    : "text-4xl font-light tracking-wide menu-item text-center";
    
  return (
    <nav className={cn(
      "flex gap-8",
      isHeader ? "flex-row items-center" : "flex-col items-center"
    )}>
      {navItems.map((item, index) => (
        <motion.div
          key={item.href}
          initial={isHeader ? {} : { opacity: 0, y: 20 }}
          animate={isHeader ? {} : { opacity: 1, y: 0 }}
          transition={{ 
            delay: isHeader ? 0 : index * 0.1,
            duration: 0.5,
          }}
          className="overflow-hidden"
        >
          <Link
            href={item.href}
            className={cn(
              linkClasses,
              pathname === item.href 
                ? "text-black font-semibold" 
                : "text-muted-foreground hover:text-black"
            )}
          >
            {item.title}
            {isHeader && (
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-black origin-left transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            )}
          </Link>
        </motion.div>
      ))}
    </nav>
  );
}