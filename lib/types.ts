export type ProductType = {
  id: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  category: string;
  sizes: string[];
  colors: string[];
  images: string[];
  featured?: boolean;
  newArrival?: boolean;
  stock: number;
};

export type CartItemType = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size: string;
  color: string;
};