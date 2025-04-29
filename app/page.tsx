import Billboard from '@/components/home/billboard';
import Categories from '@/components/home/categories';
import FeaturedProducts from '@/components/home/featured-products';
import ProductGrid from '@/components/home/product-grid';
import { getCategoryProducts } from '@/lib/data';

export default function Home() {
  // This would typically come from your API or CMS
  const featuredProducts = getCategoryProducts('featured', 3);
  const newArrivals = getCategoryProducts('new-arrivals', 8);
  
  return (
    <div className="pt-24 pb-16">
      <Billboard />
      <Categories />
      <FeaturedProducts products={featuredProducts} />
      <ProductGrid 
        title="New Arrivals" 
        description="The latest additions to our collection"
        products={newArrivals}
      />
    </div>
  );
}