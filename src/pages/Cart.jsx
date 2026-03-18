import { useNavigate, Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, addToCart } from "../store/cartSlice";
import { useLanguage } from "../context/LanguageContext";
import { cn } from "@/lib/utils";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { language } = useLanguage();
  const cart = useSelector((state) => state.cart.cartItems);
  
  const groupedCart = cart.reduce((acc, item) => {
    const existingItem = acc.find((i) => i.id === item.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);

  const cartTotal = groupedCart.reduce((total, item) => total + item.price * item.quantity, 0);

  const t = {
    empty: language === 'en' ? 'Your cart is empty' : 'عربتك فارغة',
    startShopping: language === 'en' ? 'Start Shopping' : 'ابدأ التسوق',
    title: language === 'en' ? 'Shopping Cart' : 'عربة التسوق',
    summary: language === 'en' ? 'Order Summary' : 'ملخص الطلب',
    subtotal: language === 'en' ? 'Subtotal' : 'المجموع الفرعي',
    total: language === 'en' ? 'Total' : 'الإجمالي',
    checkout: language === 'en' ? 'Checkout' : 'الدفع',
    qty: language === 'en' ? 'Qty' : 'الكمية'
  };

  if (groupedCart.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center space-y-6 py-20">
        <ShoppingBag className="w-20 h-20 mx-auto text-muted-foreground" />
        <h1 className="text-2xl font-bold">{t.empty}</h1>
        <Button onClick={() => navigate("/")} className="w-full">
          {t.startShopping}
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">{t.title} ({groupedCart.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {groupedCart.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-white p-2 border rounded">
                    <img src={item.image} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h3 className="font-bold line-clamp-1">{item.title}</h3>
                    <p className="text-primary font-bold">${item.price}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                       <span>{t.qty}: {item.quantity}</span>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-destructive"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-bold border-b pb-4">{t.summary}</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t.subtotal}</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>{t.total}</span>
                  <span className="text-primary">${cartTotal.toFixed(2)}</span>
                </div>
              </div>
              <Button className="w-full h-12 text-lg font-bold">
                {t.checkout}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Cart;
