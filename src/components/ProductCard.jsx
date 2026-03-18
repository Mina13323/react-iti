import { Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, ArrowRight, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useLanguage } from "../context/LanguageContext";
import { cn } from "@/lib/utils";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { language } = useLanguage();

  return (
    <Card className="card-hover overflow-hidden flex flex-col h-full bg-card border">
      <div className="aspect-square relative bg-white p-4">
        <img 
          src={product.image} 
          alt={product.title} 
          className="object-contain w-full h-full" 
        />
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="text-[10px] font-bold uppercase px-2 py-0.5">
            {product.category}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="py-2 px-4">
        <CardTitle className="line-clamp-1 text-sm font-bold">
          {product.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="px-4 pb-2">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">${product.price}</span>
          <div className="flex items-center gap-1 text-yellow-500">
             <Star className="w-3 h-3 fill-current" />
             <span className="text-[10px] text-muted-foreground font-medium">{product.rating?.rate}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-2 mt-auto flex flex-col gap-2">
        <Button 
          onClick={() => dispatch(addToCart(product))} 
          className="w-full h-9 gap-2"
        >
          <Plus className="w-4 h-4" /> 
          <span className="text-xs font-bold">{language === 'en' ? 'Add to Cart' : 'أضف إلى العربة'}</span>
        </Button>
        <Link 
          to={`/product/${product.id}`} 
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }), 
            "w-full h-9 flex items-center justify-center gap-2 text-xs font-semibold"
          )}
        >
          {language === 'en' ? 'Details' : 'التفاصيل'} 
          <ArrowRight className="w-3 h-3 rtl:rotate-180" />
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
