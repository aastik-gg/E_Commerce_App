import { ShoppingCart, UserPlus, LogIn, LogOut, Lock } from "lucide-react";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";
import { Link } from "react-router-dom";

function Navbar() {
  const { user, logout } = useUserStore();
  const isAdmin = user?.role === "admin";
  const { cart } = useCartStore();
  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="navbar-root w-full backdrop-blur-md border-b border-[rgba(124,58,237,0.06)]">
        <div className="navbar-inner w-full px-8 flex items-center justify-between py-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 brand">
            <div
              className="w-10 h-10 rounded-lg panel flex items-center justify-center text-xl font-bold"
              style={{ background: "var(--card)" }}
            >
              <span className="accent-gradient">S</span>
            </div>
            <div className="leading-tight">
              <div
                className="text-lg font-semibold"
                style={{ color: "var(--text)" }}
              >
                Shoply
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-4">
            <Link to="/" className="nav-link">
              Home
            </Link>

            {user && (
              <Link to="/cart" className="relative nav-link flex items-center">
                <ShoppingCart className="navbar-icons" size={20} />
                <span className="hidden sm:inline ml-1">Cart</span>
                {cart.length > 0 && (
                  <span className="cart-badge">{cart.length}</span>
                )}
              </Link>
            )}

            {isAdmin && (
              <Link to="/secret-dashboard" className="nav-cta">
                <Lock className="mr-2" size={16} />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
            )}

            {user ? (
              <button className="nav-cta secondary cursor-pointer" onClick={logout}>
                <LogOut size={16} />
                <span className="hidden sm:inline ml-2">Log Out</span>
              </button>
            ) : (
              <>
                <Link to="/signup" className="nav-cta">
                  <UserPlus className="mr-2" size={16} />
                  Sign Up
                </Link>
                <Link to="/login" className="nav-cta secondary">
                  <LogIn className="mr-2" size={16} />
                  Login
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
