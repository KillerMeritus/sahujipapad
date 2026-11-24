import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  Phone,
  MessageCircle,
  Truck,
  Search,
  User,
  ShoppingBag,
  LogOut,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { axiosInstance } from "../axiosCalls/axios";
import { selectCartTotalCount, resetCart } from "../redux/cartSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const cartCount = useSelector(selectCartTotalCount);

  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(localStorage.getItem("token")));

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setIsLoggedIn(false);
        setCurrentUser(null);
        return;
      }
      try {
        const res = await axiosInstance.get("/customers/me");
        if (res.data?.customer) {
          setCurrentUser(res.data.customer);
          setIsLoggedIn(true);
        }
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          setIsLoggedIn(false);
          setCurrentUser(null);
        }
      }
    };

    fetchUser();
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await axiosInstance.post("/customers/logout");
    } catch (error) {
      console.error(
        "Logout failed:",
        error.response?.data?.message || error.message
      );
    } finally {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setCurrentUser(null);
      dispatch(resetCart());
      navigate("/login");
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: "Home", path: "/home" },
    { label: "Products", path: "/products" },
    { label: "About Us", path: "/about" },
    ...(isLoggedIn ? [{ label: "Orders", path: "/orders" }] : []),
    ...(currentUser?.role === "admin" ? [{ label: "Admin", path: "/admin" }] : []),
    { label: "Cart", path: "/cart", badge: isLoggedIn ? cartCount : 0 },
  ];

  const isActive = (path) => {
    if (path === "/about") {
      return location.pathname === "/about" || (location.pathname === "/home" && location.hash === "#about-us");
    }
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 shadow-sm transition-all duration-200">
      {/* 4. Announcement Bar */}
      <div className="bg-[#173B24] text-[#F8F1E2] text-[11px] md:text-xs py-2 px-4 border-b border-[#214f31]">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-4">
          {/* Left: Brand positioning & Free Delivery */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-medium text-[#F3C43D]">
              <Truck size={14} className="shrink-0" />
              <span>Free Delivery On Orders Above ₹499</span>
            </span>
            <span className="hidden lg:inline text-white/30">•</span>
            <span className="hidden lg:inline text-white/80">
              Heirloom Marwari & Bikaneri Sun-Dried Recipes
            </span>
          </div>

          {/* Right: Phone & WhatsApp contact */}
          <div className="flex items-center gap-4 text-white/90">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 hover:text-[#F3C43D] transition-colors"
            >
              <Phone size={13} className="text-[#F3C43D]" />
              <span className="hidden sm:inline">+91 98765 43210</span>
            </a>
            <span className="text-white/30">•</span>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[#F3C43D] transition-colors font-medium text-[#F3C43D]"
            >
              <MessageCircle size={13} />
              <span>WhatsApp Order</span>
            </a>
          </div>
        </div>
      </div>

      {/* 5. Main Navigation Header */}
      <nav className="bg-[#FFFCF5] border-b border-[#E7E0D2] min-h-[78px] flex items-center">
        <div className="max-w-[1380px] w-full mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-6">
          
          {/* Left: Logo & Brand Tagline */}
          <Link to="/home" className="flex flex-col group shrink-0">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl sm:text-[27px] font-extrabold text-[#173B24] tracking-tight group-hover:text-[#112d1b] transition-colors">
                SAHU JI <span className="text-[#C29013]">PAPAD</span>
              </span>
              <Sparkles size={16} className="text-[#F3C43D] hidden sm:inline" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-[#737D8C] -mt-1">
              Pure Taste • Royal Crunch • Estd. 1984
            </span>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`relative px-3.5 py-1.5 rounded-md text-[13.5px] font-medium transition-all duration-150 flex items-center gap-1.5 ${
                    active
                      ? "bg-[#F3C43D] text-[#173B24] font-semibold shadow-xs"
                      : "text-[#202820] hover:text-[#173B24] hover:bg-[#F8F1E2]"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        active
                          ? "bg-[#173B24] text-[#F3C43D]"
                          : "bg-[#173B24] text-white"
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Section: Search & Actions */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            
            {/* Search Input (Desktop) */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center relative"
            >
              <input
                type="text"
                placeholder="Search papad flavours..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-44 lg:w-56 pl-8 pr-3 py-1.5 text-xs bg-[#F8F1E2] border border-[#E7E0D2] rounded-full focus:outline-hidden focus:border-[#173B24] focus:ring-1 focus:ring-[#173B24] text-[#202820] placeholder-[#737D8C]"
              />
              <Search
                size={14}
                className="absolute left-2.5 text-[#737D8C] pointer-events-none"
              />
            </form>

            {/* Shopping Cart Icon with badge */}
            <Link
              to="/cart"
              className="relative p-2 rounded-full text-[#173B24] hover:bg-[#F8F1E2] transition-colors flex items-center"
              title="Shopping Cart"
            >
              <ShoppingBag size={20} />
              {isLoggedIn && cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#173B24] text-[#F3C43D] font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-[#F3C43D]">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Customer Account & Logout Dropdown (or Sign In button for guests) */}
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="px-3 py-1.5 rounded-full bg-[#F8F1E2] border border-[#E7E0D2] text-[#173B24] hover:border-[#173B24] transition-colors flex items-center gap-2 text-xs font-semibold"
                  title="Account"
                >
                  <div className="w-5 h-5 rounded-full bg-[#173B24] text-[#F3C43D] flex items-center justify-center text-[10px] font-bold">
                    {currentUser?.fullName?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                  <span className="hidden sm:inline max-w-[90px] truncate">
                    {currentUser?.fullName?.split(" ")[0] || "Account"}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-48 bg-[#FFFCF5] border border-[#E7E0D2] rounded-xl shadow-lg py-2 z-50 text-xs animate-in fade-in zoom-in-95 duration-150"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-[#E7E0D2]">
                      <p className="font-semibold text-[#173B24] truncate">
                        {currentUser?.fullName || "Customer"}
                      </p>
                      <p className="text-[11px] text-[#737D8C] truncate">
                        {currentUser?.email || currentUser?.phone || "Customer Account"}
                      </p>
                    </div>
                    <Link
                      to="/orders"
                      className="block px-4 py-2 text-[#202820] hover:bg-[#F8F1E2] transition-colors"
                    >
                      My Orders
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-700 hover:bg-red-50 transition-colors flex items-center gap-2 border-t border-[#E7E0D2] mt-1"
                    >
                      <LogOut size={13} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`}
                className="px-3.5 py-1.5 rounded-full bg-[#173B24] hover:bg-[#112d1b] text-[#F3C43D] text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors border border-[#F3C43D]/40"
              >
                <User size={13} />
                <span>Sign In</span>
              </Link>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-[#173B24] hover:bg-[#F8F1E2]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFCF5] border-t border-[#E7E0D2] px-4 py-4 space-y-3 absolute top-full left-0 w-full shadow-xl">
            {/* Search Input for Mobile */}
            <form onSubmit={handleSearchSubmit} className="relative mb-3">
              <input
                type="text"
                placeholder="Search papad flavours..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8F1E2] border border-[#E7E0D2] rounded-lg text-[#202820]"
              />
              <Search
                size={16}
                className="absolute left-3 top-2.5 text-[#737D8C]"
              />
            </form>

            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center justify-between ${
                    isActive(link.path)
                      ? "bg-[#F3C43D] text-[#173B24] font-semibold"
                      : "text-[#202820] hover:bg-[#F8F1E2]"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#173B24] text-white">
                      {link.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            {/* Mobile Auth action */}
            <div className="pt-2 border-t border-[#E7E0D2]">
              {isLoggedIn ? (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#173B24]">
                      {currentUser?.fullName || "Account"}
                    </p>
                    <Link
                      to="/orders"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[11px] text-[#737D8C] hover:underline"
                    >
                      View My Orders
                    </Link>
                  </div>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="text-xs text-red-700 font-medium px-3 py-1.5 rounded-md bg-red-50 hover:bg-red-100 flex items-center gap-1"
                  >
                    <LogOut size={12} />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <Link
                  to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-3 rounded-lg bg-[#173B24] text-[#F3C43D] font-semibold text-xs text-center flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <User size={14} />
                  <span>Sign In / Create Account</span>
                </Link>
              )}
            </div>

            <div className="pt-2 border-t border-[#E7E0D2] flex items-center justify-between">
              <span className="text-xs text-[#737D8C]">Order over phone:</span>
              <a
                href="tel:+919876543210"
                className="text-xs font-semibold text-[#173B24]"
              >
                +91 98765 43210
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;