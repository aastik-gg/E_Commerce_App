import { Link } from "react-router-dom";
import { useCartStore } from "../stores/useCartStore";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import CartItem from "../components/CartItem";
import PeopleAlsoBought from "../components/PeopleAlsoBought";
import OrderSummary from "../components/OrderSummary";
import GiftCouponCard from "../components/GiftCouponCard";

const CartPage = () => {
  const { cart } = useCartStore();

  return (
    <div className="min-h-screen py-10 md:py-16 bg-(--bg)">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_320px] xl:grid-cols-[minmax(0,1.8fr)_360px] gap-8 xl:gap-10 items-start">
          {/* LEFT: Cart + PeopleAlsoBought */}
          <div className="space-y-8">
            <motion.div
              className="w-full panel rounded-2xl p-6 lg:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <header className="mb-8">
                <h2 className="text-2xl md:text-3xl font-extrabold accent-gradient">
                  Your Cart
                </h2>
                <p className="text-sm md:text-base text-(--muted) mt-2">
                  Review items in your cart and proceed to checkout.
                </p>
              </header>

              {cart.length === 0 ? (
                <EmptyCartUI />
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <CartItem key={item._id} item={item} />
                  ))}
                </div>
              )}
            </motion.div>

            {cart.length > 0 && (
              <div className="w-full">
                <PeopleAlsoBought />
              </div>
            )}
          </div>

          {/* RIGHT: Order summary + Coupon */}
          {cart.length > 0 && (
            <motion.aside
              className="space-y-6 sticky top-24"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="panel rounded-2xl p-6 lg:p-8">
                <OrderSummary />
              </div>
              <div className="panel rounded-2xl p-6 lg:p-8">
                <GiftCouponCard />
              </div>
            </motion.aside>
          )}
        </div>
      </div>
    </div>
  );
};
export default CartPage;

const EmptyCartUI = () => (
  <motion.div
    className="flex flex-col items-center justify-center space-y-6 py-16 panel rounded-2xl p-8"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="rounded-full p-3 bg-gradient-to-br from-(--accent)/10 to-transparent">
      <ShoppingCart className="h-20 w-20 text-(--accent) opacity-95" />
    </div>

    <h3 className="text-2xl font-extrabold text-(--text)">
      Your cart is empty
    </h3>

    <p className="text-center text-(--muted) max-w-lg">
      Looks like you {"haven't"} added anything to your cart yet. Browse
      products and add the ones you like.
    </p>

    <Link
      className="mt-4 inline-flex items-center gap-3 rounded-md px-6 py-2 font-semibold bg-gradient-to-r from-[#00FFA3] to-[#00D9FF] text-[#061826] shadow-lg hover:scale-105 transition-transform"
      to="/"
    >
      <ShoppingCart className="h-5 w-5" />
      Start Shopping
    </Link>
  </motion.div>
);
