import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowRight,
  Award,
  Truck,
  Headphones,

  ShoppingBag,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Flame,
  Leaf,
  SunMedium,
} from "lucide-react";
import { axiosInstance } from "../axiosCalls/axios";
import { addToCart, selectCartItems } from "../redux/cartSlice";

const HERO_SLIDES = [
  {
    eyebrow: "HEIRLOOM TRADITION • SINCE 1984",
    titleStart: "Crispy, Sun-Dried & Handcrafted ",
    titleHighlight: "Desi Papad",
    subtitle:
      "Crafted with heirloom Bikaneri recipes, stone-ground lentils, and pure mountain hing for the authentic Indian crunch in every bite.",
    badge: "100% Sun-Cured & Pure",
    categoryFilter: "Moong Papad",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
  },
  {
    eyebrow: "ROYAL SPICE HERITAGE",
    titleStart: "Fiery Black Pepper & Aromatic ",
    titleHighlight: "Punjabi Urad",
    subtitle:
      "Rolled thin with coarsely crushed Malabar black pepper and roasted cumin. Bursting with robust flavour whether roasted on flame or deep-fried.",
    badge: "Chef's Signature Roast",
    categoryFilter: "Urad Special",
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    eyebrow: "FESTIVE FAMILY PACKS",
    titleStart: "Royal Rajasthan Assorted ",
    titleHighlight: "Feast Combos",
    subtitle:
      "Four signature varieties packaged in air-tight moisture protection. Perfect gift for festive meals, family gatherings, and tea-time crunch.",
    badge: "Best Value Family Pack",
    categoryFilter: "Traditional Combos",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80",
  },
];

const CATEGORIES = [
  {
    name: "Moong Papad",
    subtitle: "Bikaneri Kali Mirch",
    categoryKey: "Moong Papad",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Urad Special",
    subtitle: "Spicy Punjabi Tadka",
    categoryKey: "Urad Special",
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Chana Masala",
    subtitle: "Crisp Ajwain Zing",
    categoryKey: "Chana Masala",
    image:
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Khatta Meetha",
    subtitle: "Sweet & Tangy Heritage",
    categoryKey: "Khatta Meetha",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Bikaneri Crunchy",
    subtitle: "Extra Crisp Royal Feast",
    categoryKey: "Bikaneri Crunchy",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Traditional Combos",
    subtitle: "Assorted Festive Value",
    categoryKey: "Traditional Combos",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [customer, setCustomer] = useState(null);
  const [popularProducts, setPopularProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [cartAddingId, setCartAddingId] = useState(null);

  const cartItems = useSelector(selectCartItems);


  // Fetch customer profile & popular products
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          // Customer profile
          const customerRes = await axiosInstance.get("/customers/me");
          setCustomer(customerRes.data.customer);
        } catch (err) {
          if (err.response?.status === 401) {
            localStorage.removeItem("token");
            setCustomer(null);
          }
        }
      }

      try {
        // Fetch products
        const productsRes = await axiosInstance.get("/products");
        const allProducts = Array.isArray(productsRes.data) ? productsRes.data : [];
        
        // Filter papad products first, or take top 3
        const papadItems = allProducts.filter((p) =>
          [
            "Moong Papad",
            "Urad Special",
            "Chana Masala",
            "Khatta Meetha",
            "Bikaneri Crunchy",
            "Traditional Combos",
          ].includes(p.category)
        );

        const itemsToShow = papadItems.length >= 3 ? papadItems.slice(0, 3) : allProducts.slice(0, 3);
        setPopularProducts(itemsToShow);
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  // Auto rotate hero slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = async (product) => {
    if (cartAddingId) return;

    const token = localStorage.getItem("token");
    if (!token) {
      sessionStorage.setItem("pending_cart_action", JSON.stringify({
        productId: product._id,
        quantity: 1,
        buyNow: false
      }));
      navigate(`/login?redirect=${encodeURIComponent("/home")}&intent=cart`);
      return;
    }

    setCartAddingId(product._id);
    try {
      await dispatch(addToCart(product._id));
    } catch (err) {
      console.error("Cart error:", err);
    } finally {
      setCartAddingId(null);
    }
  };



  const isProductInCart = (id) => {
    return cartItems.some((item) => (item.product?._id || item.product) === id);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#F8F1E2] text-[#173B24]">
        <div className="w-12 h-12 border-4 border-[#173B24] border-t-[#F3C43D] rounded-full animate-spin"></div>
        <p className="mt-4 font-serif text-lg font-medium">Preparing Sahu Ji Papad Delicacies...</p>
      </div>
    );
  }

  const activeHero = HERO_SLIDES[currentSlide];

  return (
    <div className="bg-[#F8F1E2] text-[#202820] min-h-screen">

      {/* Welcome Notification Bar for Logged-in Customer */}
      {customer && (
        <div className="bg-[#FFFCF5] border-b border-[#E7E0D2] py-2 px-6">
          <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-[#737D8C] gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              <span className="text-[#202820] font-medium">
                Namaste, <strong className="text-[#173B24]">{customer.fullName}</strong>! Welcome to Sahu Ji Papad.
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11.5px]">
              <Link to="/products" className="text-[#173B24] font-semibold hover:underline">
                Browse Full Menu →
              </Link>
              <span>•</span>
              <Link to="/orders" className="text-[#737D8C] hover:text-[#173B24]">
                My Orders
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          6. HERO BANNER
          - Desktop height: 340-400px
          - Background: Forest Green (#173B24)
          - Left: Gold eyebrow, white serif headline with gold highlight, short description,
                  Mustard-gold "Shop Now" button, carousel indicators.
          - Right: High-resolution crispy papad & spices photography.
          ========================================================================= */}
      <section className="relative bg-[#173B24] text-[#F8F1E2] overflow-hidden border-b border-[#1f4a2f]">
        {/* Subtle Indian motif background overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F3C43D_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 lg:py-14 min-h-[380px] lg:min-h-[420px] flex items-center relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
            
            {/* Left Content (Text Composition) */}
            <div className="lg:col-span-7 space-y-4 md:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#F3C43D]/30 text-[#F3C43D] text-[11px] md:text-xs font-semibold tracking-wider uppercase">
                <Sparkles size={13} />
                <span>{activeHero.eyebrow}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[48px] xl:text-[54px] font-bold text-white leading-[1.15] tracking-tight">
                {activeHero.titleStart}
                <span className="text-[#F3C43D] italic">{activeHero.titleHighlight}</span>
              </h1>

              <p className="text-sm md:text-base text-[#F8F1E2]/85 max-w-xl leading-relaxed">
                {activeHero.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={`/products?category=${encodeURIComponent(activeHero.categoryFilter)}`}
                  className="px-6 py-3 bg-[#F3C43D] hover:bg-[#e0b02f] text-[#173B24] font-semibold text-sm rounded-lg shadow-md transition-all duration-150 flex items-center gap-2 group"
                >
                  <span>Shop Now</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

                <a
                  href="#categories"
                  className="px-5 py-3 border border-[#F3C43D]/50 hover:border-[#F3C43D] text-white hover:text-[#F3C43D] text-sm font-medium rounded-lg transition-colors bg-white/5 backdrop-blur-xs"
                >
                  Explore Flavours
                </a>
              </div>

              {/* Carousel Indicators */}
              <div className="flex items-center gap-2.5 pt-4">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      currentSlide === idx
                        ? "w-8 bg-[#F3C43D]"
                        : "w-2.5 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Food Photograph with warm natural lighting */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-[420px] lg:max-w-none aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#F3C43D]/30 group">
                <img
                  src={activeHero.image}
                  alt={activeHero.titleHighlight}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Subtle dark gradient for readability & contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none"></div>

                {/* Floating Authenticity Tag */}
                <div className="absolute bottom-3 left-3 right-3 bg-[#173B24]/90 backdrop-blur-md p-3 rounded-xl border border-[#F3C43D]/40 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-serif font-bold text-white text-sm">
                      {activeHero.badge}
                    </p>
                    <p className="text-[11px] text-[#F3C43D]">Natural Sun-Dried Bikaneri Special</p>
                  </div>
                  <span className="text-[11px] font-semibold bg-[#F3C43D] text-[#173B24] px-2.5 py-1 rounded-md">
                    Estd. 1984
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          7. SHOP BY CATEGORY
          - Warm cream background (#F8F1E2)
          - Centred section heading with thin gold decorative lines
          - Six evenly spaced category items on desktop with soft circular crops
          ========================================================================= */}
      <section id="categories" className="py-14 md:py-16 bg-[#F8F1E2] border-b border-[#E7E0D2]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          
          {/* Section Heading with Thin Gold Decorative Lines */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#C29013] block mb-1">
              TRADITIONAL VARIETIES
            </span>
            <div className="traditional-divider">
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#173B24]">
                Shop By Traditional Category
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#737D8C] mt-2">
              Every variety is made with stone-ground dal, fragrant Rajasthan spices, and time-honoured drying techniques.
            </p>
          </div>

          {/* 6 Category Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 stagger-children">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.categoryKey)}`}
                className="group flex flex-col items-center bg-[#FFFCF5] p-4 rounded-2xl border border-[#E7E0D2] shadow-xs hover:border-[#F3C43D] card-hover-lift text-center"
              >
                {/* Circular / Soft Oval Crop Food Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#E7E0D2] group-hover:border-[#F3C43D] p-1 bg-[#F8F1E2] transition-colors shadow-inner mb-3">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <h3 className="font-serif font-bold text-sm sm:text-base text-[#173B24] group-hover:text-[#C29013] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-[#737D8C] mt-0.5">
                  {cat.subtitle}
                </p>

                <span className="mt-2 text-[10px] font-semibold text-[#173B24] group-hover:underline flex items-center gap-1">
                  View Range →
                </span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          8. POPULAR PRODUCTS SECTION
          - Desktop composition:
            1. Promotional panel on the left (Forest Green, serif heading, gold highlight,
               short text, gold-outlined View All Products button, subtle Indian motif)
            2. Three product cards in the middle (Off-white, beige border, 10-12px radius,
               food photograph, best-seller badge, name, price, Add to Cart)
            3. Trust-benefit column on the right (4 vertically aligned benefits with
               outline icons in cream circular backgrounds)
          ========================================================================= */}
      <section className="py-14 md:py-16 bg-[#F8F1E2] border-b border-[#E7E0D2]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#C29013] block mb-1">
                HANDCRAFTED FAVOURITES
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#173B24]">
                Popular Family Choices
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173B24] hover:text-[#C29013] transition-colors"
            >
              <span>Explore All Products</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* 3-Column Desktop Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* 1. Left Promotional Panel */}
            <div className="lg:col-span-3 bg-[#173B24] text-[#F8F1E2] rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-[#214f31] relative overflow-hidden shadow-sm">
              {/* Indian geometric pattern backdrop */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F3C43D_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none"></div>

              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F3C43D] uppercase tracking-wider">
                  <Flame size={13} />
                  Signature Flavour
                </span>
                
                <h3 className="font-serif text-2xl sm:text-[26px] font-bold text-white leading-snug">
                  Heirloom <span className="text-[#F3C43D]">Flavours</span> For Every Family Feast
                </h3>

                <p className="text-xs text-[#F8F1E2]/80 leading-relaxed">
                  Stone-ground lentils rolled thin by artisan makers and sun-cured naturally. No shortcuts, no artificial additions.
                </p>

                <div className="pt-2">
                  <div className="flex items-center gap-2 text-xs text-[#F8F1E2]/90">
                    <CheckCircle2 size={14} className="text-[#F3C43D]" />
                    <span>Pure Hing & Kali Mirch</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#F8F1E2]/90 mt-1">
                    <CheckCircle2 size={14} className="text-[#F3C43D]" />
                    <span>Air-tight Corrugated Packing</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-6">
                <Link
                  to="/products"
                  className="w-full py-2.5 px-4 text-center border border-[#F3C43D] text-[#F3C43D] hover:bg-[#F3C43D] hover:text-[#173B24] rounded-lg text-xs font-semibold transition-all duration-150 block"
                >
                  View All Products
                </Link>
              </div>
            </div>

            {/* 2. Middle 3 Product Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
              {popularProducts.map((product, idx) => {
                const inCart = isProductInCart(product._id);
                const isAdding = cartAddingId === product._id;


                return (
                  <div
                    key={product._id}
                    className="bg-[#FFFCF5] rounded-xl border border-[#E7E0D2] shadow-xs card-hover-lift flex flex-col justify-between overflow-hidden group"
                  >
                    <div>
                      {/* Product Photograph with Tag */}
                      <div className="relative h-44 bg-[#F8F1E2] overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        
                        {/* Best Seller / Deal Label */}
                        <span className="absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#173B24] text-[#F3C43D] border border-[#F3C43D]/30 shadow-xs">
                          {idx === 0 ? "Best Seller" : idx === 1 ? "Chef's Choice" : "Special Deal"}
                        </span>


                      </div>

                      {/* Product Content */}
                      <div className="p-3.5 pb-2">
                        <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C29013] block">
                          {product.category}
                        </span>

                        <h4 className="font-serif font-bold text-sm text-[#173B24] line-clamp-1 mt-0.5" title={product.name}>
                          {product.name}
                        </h4>

                        <div className="flex items-baseline justify-between mt-2.5">
                          <div>
                            <span className="text-base font-extrabold text-[#202820]">
                              ₹{product.price}
                            </span>
                            <span className="text-[10px] text-[#737D8C] ml-1">
                              / pack
                            </span>
                          </div>
                          
                          <span
                            className={`text-[10.5px] font-medium ${
                              product.stock > 0 ? "text-emerald-700" : "text-red-600"
                            }`}
                          >
                            {product.stock > 0 ? "In Stock" : "Sold Out"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="p-3.5 pt-0 space-y-1.5">
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={isAdding || product.stock === 0}
                        className="w-full py-2 bg-[#173B24] hover:bg-[#112d1b] text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 disabled:bg-gray-300 disabled:cursor-not-allowed"
                      >
                        <ShoppingBag size={13} className="text-[#F3C43D]" />
                        <span>
                          {isAdding
                            ? "Adding..."
                            : product.stock === 0
                            ? "Out of Stock"
                            : inCart
                            ? "Add More"
                            : "Add to Cart"}
                        </span>
                      </button>

                      <Link
                        to={`/products/${product._id}`}
                        className="block text-center text-[11px] font-medium text-[#737D8C] hover:text-[#173B24] transition-colors py-0.5"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 3. Right Trust-Benefit Column */}
            <div className="lg:col-span-3 bg-[#FFFCF5] rounded-2xl p-6 border border-[#E7E0D2] shadow-xs flex flex-col justify-between space-y-5">
              <div>
                <span className="text-[11px] font-semibold text-[#C29013] uppercase tracking-wider block mb-1">
                  WHY SAHU JI
                </span>
                <h3 className="font-serif text-lg font-bold text-[#173B24]">
                  The Purity Promise
                </h3>
              </div>

              {/* 4 Vertically Aligned Benefits */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F8F1E2] border border-[#E7E0D2] flex items-center justify-center text-[#173B24] shrink-0">
                    <Leaf size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#202820]">Natural Ingredients</h4>
                    <p className="text-[11px] text-[#737D8C]">
                      Stone-ground pulses, hand-crushed whole spices, zero chemical preservatives.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F8F1E2] border border-[#E7E0D2] flex items-center justify-center text-[#173B24] shrink-0">
                    <SunMedium size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#202820]">Hygienic Sun-Drying</h4>
                    <p className="text-[11px] text-[#737D8C]">
                      Cured on sanitized elevated trays under dry desert sunshine.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F8F1E2] border border-[#E7E0D2] flex items-center justify-center text-[#173B24] shrink-0">
                    <Truck size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#202820]">Reliable Delivery</h4>
                    <p className="text-[11px] text-[#737D8C]">
                      Breakage-resistant moisture locked corrugated box shipping.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F8F1E2] border border-[#E7E0D2] flex items-center justify-center text-[#173B24] shrink-0">
                    <Headphones size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#202820]">Customer Support</h4>
                    <p className="text-[11px] text-[#737D8C]">
                      Direct phone & WhatsApp assistance for prompt resolution.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E7E0D2]">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[#173B24] hover:text-[#C29013] transition-colors flex items-center justify-between"
                >
                  <span>Have questions? WhatsApp Us</span>
                  <span>→</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          9. ABOUT US SECTION
          - Dedicated About Us section with clean two-column layout
          - Left: Authentic photograph of business/craft
          - Right: Small eyebrow heading, elegant serif title, brand intro,
                   description, Learn More button.
          ========================================================================= */}
      <section id="about-us" className="py-16 md:py-20 bg-[#F8F1E2]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Side: Authentic Photograph */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#E7E0D2] shadow-xl group">
                <img
                  src="https://images.unsplash.com/photo-1514944298352-7d2d3856b3b2?auto=format&fit=crop&w=1000&q=80"
                  alt="Traditional Sahu Ji Papad artisan craft"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Decorative golden corner frame */}
                <div className="absolute inset-4 border border-[#F3C43D]/50 rounded-xl pointer-events-none"></div>

                {/* Heritage Overlay Badge */}
                <div className="absolute bottom-4 left-4 bg-[#173B24] text-[#F8F1E2] p-3 rounded-xl border border-[#F3C43D]/40 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Award size={18} className="text-[#F3C43D]" />
                    <span className="font-serif font-bold text-sm text-white">Vidisha, Madhya Pradesh</span>
                  </div>
                  <p className="text-[10.5px] text-[#F8F1E2]/70 mt-0.5">Baraipura • Taste of Tradition</p>
                </div>
              </div>
            </div>

            {/* Right Side: Narrative Composition */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#C29013] block">
                ABOUT US
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#173B24] leading-tight">
                Bringing the Taste of Tradition to Your Table
              </h2>

              <p className="text-sm sm:text-base text-[#202820] font-medium leading-relaxed">
                At <strong>SAHU JI PAPAD</strong>, we believe that the simplest meals become special with the flavours we cherish. Rooted in the love for traditional Indian food, our business is dedicated to bringing papad that adds a familiar, delightful touch to everyday dining.
              </p>

              <p className="text-xs sm:text-sm text-[#737D8C] leading-relaxed">
                Based in <strong>Baraipura, Vidisha, Madhya Pradesh</strong>, we are passionate about papad and the role it plays in Indian kitchens. Whether served alongside a home-cooked meal or enjoyed as a crispy snack, papad has a special place in our food culture.
              </p>

              <div className="p-3.5 rounded-xl bg-[#F0E6D2]/60 border border-[#E7E0D2] space-y-1">
                <span className="text-xs font-bold text-[#173B24] block uppercase tracking-wide">
                  Signature Specialty Range
                </span>
                <p className="text-xs text-[#202820] leading-relaxed">
                  Our range includes <strong>Moong Katran</strong> and <strong>Handmade Moong Papad</strong>, crafted for those who appreciate the timeless taste of traditional Indian papad.
                </p>
              </div>

              {/* Core Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2.5 text-xs text-[#202820]">
                  <span className="w-5 h-5 rounded-full bg-[#173B24] text-[#F3C43D] flex items-center justify-center text-[10px] shrink-0 font-bold">
                    ✓
                  </span>
                  <span>Handmade Moong Papad & Moong Katran</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#202820]">
                  <span className="w-5 h-5 rounded-full bg-[#173B24] text-[#F3C43D] flex items-center justify-center text-[10px] shrink-0 font-bold">
                    ✓
                  </span>
                  <span>Pure & Traditional Indian Flavours</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#202820]">
                  <span className="w-5 h-5 rounded-full bg-[#173B24] text-[#F3C43D] flex items-center justify-center text-[10px] shrink-0 font-bold">
                    ✓
                  </span>
                  <span>Clear Product Info & Honest Quality</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#202820]">
                  <span className="w-5 h-5 rounded-full bg-[#173B24] text-[#F3C43D] flex items-center justify-center text-[10px] shrink-0 font-bold">
                    ✓
                  </span>
                  <span>Friendly & Trustworthy Support</span>
                </div>
              </div>

              <p className="text-xs font-serif italic text-[#173B24] pt-1">
                "SAHU JI PAPAD — A Taste of Tradition, Made for Every Meal."
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/products"
                  className="px-6 py-2.5 bg-[#173B24] hover:bg-[#112d1b] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center gap-2"
                >
                  <span>Explore Our Papad Range</span>
                  <ArrowRight size={15} className="text-[#F3C43D]" />
                </Link>

                <Link
                  to="/about"
                  className="px-5 py-2.5 border border-[#173B24] text-[#173B24] hover:bg-[#173B24] hover:text-white text-xs sm:text-sm font-medium rounded-lg transition-colors"
                >
                  Read Full Story
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
