import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const { cart } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent">
          DigiTools
        </h1>

        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#products" className="hover:text-foreground transition-colors">Products</a>
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</a>
          <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <ShoppingCart className="w-4 h-4 text-foreground" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </div>
          <a href="#login" className="text-sm font-medium text-foreground hover:text-foreground/80 transition-colors">Login</a>
          <a href="#get-started" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] px-5 py-2 text-sm font-semibold text-white hover:opacity-90 transition-all">
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
