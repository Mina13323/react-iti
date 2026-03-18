import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, Loader2, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useLanguage } from "../context/LanguageContext";
import { cn } from "@/lib/utils";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { language } = useLanguage();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
          throw new Error("Product not found");
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-muted-foreground">{language === 'en' ? 'Loading...' : 'جاري التحميل...'}</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-10 space-y-4">
        <p className="text-destructive font-bold">{error || "Product not found"}</p>
        <Button onClick={() => navigate("/")}>{language === 'en' ? 'Back' : 'رجوع'}</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="gap-2">
        <ArrowLeft className="w-4 h-4" /> {language === 'en' ? 'Back' : 'رجوع'}
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 border rounded-lg flex items-center justify-center aspect-square">
          <img 
            src={product.image} 
            alt={product.title} 
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Badge variant="outline">{product.category}</Badge>
            <h1 className="text-2xl font-bold">{product.title}</h1>
            <div className="flex items-center gap-2 text-yellow-500 text-sm">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-bold text-foreground">{product.rating?.rate}</span>
              <span className="text-muted-foreground">({product.rating?.count} {language === 'en' ? 'reviews' : 'تقييم'})</span>
            </div>
          </div>

          <p className="text-3xl font-bold text-primary">${product.price}</p>
          
          <div className="border-t pt-4">
            <h3 className="font-bold mb-2">{language === 'en' ? 'Description' : 'الوصف'}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <Button 
            onClick={() => dispatch(addToCart(product))} 
            className="w-full md:w-auto px-10 h-12 text-lg font-bold gap-2"
          >
            <Plus className="w-5 h-5" /> 
            {language === 'en' ? 'Add to Cart' : 'أضف إلى العربة'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
