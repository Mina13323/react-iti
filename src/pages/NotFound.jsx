import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { Ghost, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-6 px-4">
      <Ghost className="w-16 h-16 text-muted-foreground" />
      
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
        <p className="text-muted-foreground max-w-xs mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
      </div>

      <Link 
        to="/" 
        className={cn(
          buttonVariants({ variant: "default" }), 
          "flex items-center gap-2"
        )}
      >
        <Home className="w-4 h-4" /> Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
