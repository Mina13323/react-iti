import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Loader2, Filter } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useLanguage } from "../context/LanguageContext";

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");
  const { language } = useLanguage();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = category 
    ? products.filter(p => {
        const targetCategory = category === "clothing" ? ["men's clothing", "women's clothing"] : [category];
        return targetCategory.includes(p.category.toLowerCase());
      })
    : products;

  const categories = [
    { id: "all", name: language === 'en' ? 'All' : 'الكل', value: null },
    { id: "electronics", name: language === 'en' ? 'Electronics' : 'إلكترونيات', value: "electronics" },
    { id: "jewelery", name: language === 'en' ? 'Jewelery' : 'مجوهرات', value: "jewelery" },
    { id: "clothing", name: language === 'en' ? 'Clothing' : 'ملابس', value: "clothing" }
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium">
          {language === 'en' ? 'Loading products...' : 'جاري تحميل المنتجات...'}
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 space-y-4">
        <p className="text-destructive font-bold">{error}</p>
        <Button onClick={() => window.location.reload()} variant="outline">
          {language === 'en' ? 'Retry' : 'إعادة المحاولة'}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Simple Filter Section */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-6 border-b">
        <div className="flex items-center gap-2">
           <Filter className="w-5 h-5 text-muted-foreground" />
           <h3 className="font-bold">{language === 'en' ? 'Categories' : 'التصنيفات'}</h3>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <Button 
              key={cat.id}
              variant={category === cat.value ? "default" : "outline"} 
              size="sm"
              onClick={() => cat.value ? setSearchParams({ category: cat.value }) : setSearchParams({})}
              className="rounded-full px-5"
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
           <p className="text-muted-foreground">No products found.</p>
        </div>
      )}
    </div>
  );
};

export default ProductsList;
