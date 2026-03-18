import { Link, Outlet, useNavigate } from "react-router-dom";
import { ShoppingCart, Home, Sun, Moon, Languages, Store, LogIn, LogOut } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSelector } from "react-redux";
import useThemeStore from "../../store/useThemeStore";
import useAuthStore from "../../store/useAuthStore";
import { useLanguage } from "../../context/LanguageContext";
import { cn } from "@/lib/utils";

const MainLayout = () => {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const cartCount = cartItems.length;
  const { theme, toggleTheme } = useThemeStore();
  const { language, toggleLanguage } = useLanguage();
  const { token, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className={`min-h-screen flex flex-col ${theme}`}>
      {/* Simple Header */}
      <header className="sticky top-0 z-50 bg-card border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <Store className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">Store</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-2">
            <Link 
              to="/" 
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }), 
                "flex items-center gap-2"
              )}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">{language === 'en' ? 'Home' : 'الرئيسية'}</span>
            </Link>

            <Button variant="ghost" size="sm" onClick={toggleLanguage}>
              <Languages className="w-4 h-4 mr-1" />
              {language.toUpperCase()}
            </Button>

            <Button variant="ghost" size="icon" onClick={toggleTheme} className="w-9 h-9">
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>

            <div className="w-px h-4 bg-border mx-2"></div>

            {token ? (
              <Button variant="ghost" size="sm" onClick={handleLogout} className="flex items-center gap-2">
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">{language === 'en' ? 'Logout' : 'خروج'}</span>
              </Button>
            ) : (
              <Link 
                to="/login" 
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }), 
                  "flex items-center gap-2"
                )}
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">{language === 'en' ? 'Login' : 'دخول'}</span>
              </Link>
            )}

            <Link 
              to="/cart" 
              className={cn(
                buttonVariants({ size: "sm" }), 
                "relative flex items-center gap-2"
              )}
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">{language === 'en' ? 'Cart' : 'العربة'}</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold border-2 border-background">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Outlet />
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t py-8 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Store className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold text-muted-foreground">Store</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
