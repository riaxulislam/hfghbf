import { Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

import rocketIcon from "@/assets/rocket.png";
import writingIcon from "@/assets/writing.png";
import designIcon from "@/assets/design-tool.png";
import operationIcon from "@/assets/operation.png";
import playIcon from "@/assets/play.png";
import packageIcon from "@/assets/package.png";
import portfolioIcon from "@/assets/portfolio.png";

const iconMap: Record<string, string> = {
  rocket: rocketIcon,
  writing: writingIcon,
  "design-tool": designIcon,
  operation: operationIcon,
  play: playIcon,
  package: packageIcon,
  portfolio: portfolioIcon,
};

const CartView = () => {
  const { cart, removeFromCart, checkout, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 space-y-4">
        <ShoppingBag className="w-16 h-16 mx-auto text-slate-300" />
        <h3 className="text-xl font-semibold text-slate-700">Your cart is empty</h3>
        <p className="text-sm text-slate-500">Browse products and add items to your cart.</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto rounded-3xl border border-slate-200 bg-white p-6 ring-1 ring-slate-100">
      <h3 className="text-3xl font-extrabold text-slate-900 mb-6">Your Cart</h3>
      <div className="space-y-3">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-4xl bg-gradient-to-br from-indigo-100 to-purple-100">
              <img src={iconMap[item.icon] || rocketIcon} alt={item.name} className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-900">{item.name}</h4>
              <p className="text-sm font-medium text-slate-500">${item.price}</p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="inline-flex items-center gap-1 rounded-full border border-rose-100 bg-rose-50 px-3 py-1.5 text-sm font-semibold text-rose-600"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="mt-2 px-5 py-0">
        <div className="flex items-center justify-between">
          <p className="text-sm">Total</p>
          <p className="text-2xl font-bold text-slate-900">${totalPrice}</p>
        </div>
      </div>
      <button
        onClick={checkout}
        className="mt-5 w-full rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:from-[#3b24b8] hover:to-[#7a0ed9] hover:shadow-2xl"
      >
        Proceed To Checkout
      </button>
    </div>
  );
};

export default CartView;
