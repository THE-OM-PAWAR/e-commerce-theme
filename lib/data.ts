import { ProductType } from './types';

// Sample product data
const products: ProductType[] = [
  {
    id: '1',
    name: 'Minimal Silk Blouse',
    description: 'Luxurious silk blouse with a clean, minimal design',
    price: 120,
    category: 'tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Beige'],
    images: [
      'https://images.pexels.com/photos/13691527/pexels-photo-13691527.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/13691528/pexels-photo-13691528.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    featured: true,
    stock: 15,
  },
  {
    id: '2',
    name: 'Contemporary Linen Pants',
    description: 'High-waisted linen pants perfect for warmer weather',
    price: 95,
    category: 'bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Black', 'Navy'],
    images: [
      'https://images.pexels.com/photos/6046226/pexels-photo-6046226.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/6046230/pexels-photo-6046230.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    featured: true,
    stock: 20,
  },
  {
    id: '3',
    name: 'Structured Canvas Jacket',
    description: 'Oversized canvas jacket with structured shoulders',
    price: 180,
    category: 'outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Olive', 'Black'],
    images: [
      'https://images.pexels.com/photos/6311475/pexels-photo-6311475.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/6311606/pexels-photo-6311606.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    featured: true,
    stock: 10,
  },
  {
    id: '4',
    name: 'Simple Cotton Tee',
    description: 'Essential cotton t-shirt in a loose, comfortable fit',
    price: 45,
    salePrice: 35,
    category: 'tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Gray', 'Navy'],
    images: [
      'https://images.pexels.com/photos/5693889/pexels-photo-5693889.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/5693888/pexels-photo-5693888.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    newArrival: true,
    stock: 25,
  },
  {
    id: '5',
    name: 'Pleated Midi Skirt',
    description: 'Elegant pleated midi skirt with a flattering silhouette',
    price: 85,
    category: 'bottoms',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black', 'Beige', 'Navy'],
    images: [
      'https://images.pexels.com/photos/6311593/pexels-photo-6311593.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/6311595/pexels-photo-6311595.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    newArrival: true,
    stock: 15,
  },
  {
    id: '6',
    name: 'Oversized Wool Coat',
    description: 'Luxurious wool blend coat in an oversized fit',
    price: 250,
    category: 'outerwear',
    sizes: ['S', 'M', 'L'],
    colors: ['Camel', 'Black', 'Gray'],
    images: [
      'https://images.pexels.com/photos/5693896/pexels-photo-5693896.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/5693897/pexels-photo-5693897.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    newArrival: true,
    stock: 8,
  },
  {
    id: '7',
    name: 'Minimalist Slip Dress',
    description: 'Simple yet elegant slip dress for any occasion',
    price: 110,
    category: 'dresses',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black', 'White', 'Sage'],
    images: [
      'https://images.pexels.com/photos/6044262/pexels-photo-6044262.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    newArrival: true,
    stock: 12,
  },
  {
    id: '8',
    name: 'Wide Leg Jeans',
    description: 'High-waisted wide leg jeans with a vintage feel',
    price: 98,
    category: 'bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Light Wash', 'Medium Wash', 'Dark Wash'],
    images: [
      'https://images.pexels.com/photos/1485031/pexels-photo-1485031.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/6764034/pexels-photo-6764034.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    newArrival: true,
    stock: 18,
  },
  {
    id: '9',
    name: 'Cashmere Sweater',
    description: 'Soft cashmere sweater with ribbed details',
    price: 145,
    salePrice: 115,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Black', 'Gray', 'Camel'],
    images: [
      'https://images.pexels.com/photos/6046250/pexels-photo-6046250.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/6046251/pexels-photo-6046251.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    newArrival: true,
    stock: 10,
  },
  {
    id: '10',
    name: 'Structured Blazer',
    description: 'Classic structured blazer for a polished look',
    price: 175,
    category: 'outerwear',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Beige'],
    images: [
      'https://images.pexels.com/photos/6311649/pexels-photo-6311649.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/6311622/pexels-photo-6311622.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    newArrival: true,
    stock: 15,
  },
  {
    id: '11',
    name: 'Linen Scarf',
    description: 'Lightweight linen scarf perfect for layering',
    price: 45,
    category: 'accessories',
    sizes: ['One Size'],
    colors: ['Natural', 'Black', 'Blue'],
    images: [
      'https://images.pexels.com/photos/6311637/pexels-photo-6311637.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/6311638/pexels-photo-6311638.jpeg?auto=compress&cs=tinysrgb&w=1600',
    ],
    newArrival: true,
    stock: 20,
  },
];

export function getAllProducts(): ProductType[] {
  return products;
}

export function getProductById(id: string): ProductType | undefined {
  return products.find(product => product.id === id);
}

export function getProductsByCategory(category: string): ProductType[] {
  return products.filter(product => product.category === category);
}

export function getFeaturedProducts(): ProductType[] {
  return products.filter(product => product.featured);
}

export function getNewArrivals(): ProductType[] {
  return products.filter(product => product.newArrival);
}

export function getCategoryProducts(category: 'featured' | 'new-arrivals' | string, limit?: number): ProductType[] {
  let result: ProductType[] = [];
  
  if (category === 'featured') {
    result = getFeaturedProducts();
  } else if (category === 'new-arrivals') {
    result = getNewArrivals();
  } else {
    result = getProductsByCategory(category);
  }
  
  if (limit && limit > 0) {
    return result.slice(0, limit);
  }
  
  return result;
}