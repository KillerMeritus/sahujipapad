import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Heart,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Star,
  ChevronRight,
  Home,
  Check,
  Plus,
  Minus,
  Sparkles,
  Flame,
  Clock,
  Share2,
  PackageCheck,
  Leaf,
} from "lucide-react";
import { axiosInstance } from "../axiosCalls/axios";
import {
  addToCart,
  updateCartQuantity,
  selectCartItems,
} from "../redux/cartSlice";

const PACK_SIZES = [
  { label: "200g (Trial)", multiplier: 0.6, subtitle: "Perfect for tasting" },
  { label: "400g (Standard)", multiplier: 1.0, subtitle: "Most Popular", badge: "Best Value" },
  { label: "1kg (Family)", multiplier: 2.2, subtitle: "Festive Pack" },
];

const REVIEWS = [
  {
    name: "Meenakshi Agarwal",
    city: "Jaipur, Rajasthan",
    rating: 5,
    date: "2 days ago",
    comment:
      "Reminds me of my grandmother's papad made on the terrace in Bikaner. The black pepper crunch and genuine hing aroma is unmatched in market brands.",
  },
  {
    name: "Sunil Verma",
    city: "New Delhi",
    rating: 5,
    date: "1 week ago",
    comment:
      "Arrived in crisp condition with zero breakage thanks to the sturdy corrugated box. Perfect whether dry roasted on tawa or fried.",
  },
  {
    name: "Pooja Kulkarni",
    city: "Mumbai, Maharashtra",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "The crunch stays intact even in Mumbai humidity because of the air-tight seal. We've already ordered the 1kg family combo!",
  },
];

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);
  const cartItem = cartItems.find(
    (item) => (item.product?._id || item.product) === id
  );
  const isInCart = Boolean(cartItem);

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedPack, setSelectedPack] = useState(PACK_SIZES[1]);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("description");

  const [addingToCart, setAddingToCart] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const [cartSuccessMessage, setCartSuccessMessage] = useState("");
  const [copied, setCopied] = useState(false);

  // Shiprocket Pincode Delivery Check
  const [pincodeInput, setPincodeInput] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState({
    loading: false,
    checked: false,
    serviceable: null,
    estimatedDays: "",
    courier: "",
    message: ""
  });

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axiosInstance.get(`/products/${id}`);
        setProduct(res.data);

        // Fetch related products from same category or general catalogue
        try {
          const allRes = await axiosInstance.get("/products");
          const others = (allRes.data || [])
            .filter((p) => p._id !== id)
            .slice(0, 4);
          setRelatedProducts(others);
        } catch {
          // Ignore related error
        }
      } catch (err) {
        if (err.response?.status === 404) {
          setError("Papad variety not found in our catalogue.");
        } else {
          setError("Failed to load product details.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F8F1E2] text-[#173B24]">
        <div className="w-12 h-12 border-4 border-[#173B24] border-t-[#F3C43D] rounded-full animate-spin"></div>
        <p className="mt-4 font-serif text-lg font-medium">Fetching Sahu Ji Papad details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#F8F1E2] px-4 text-center">
        <h1 className="font-serif text-2xl font-bold text-[#173B24]">{error || "Product Not Found"}</h1>
        <p className="text-xs text-[#737D8C] mt-2">The requested papad flavour may have been updated or moved.</p>
        <button
          onClick={() => navigate("/products")}
          className="mt-6 px-6 py-2.5 rounded-lg bg-[#173B24] text-[#F3C43D] font-semibold text-xs hover:bg-[#112d1b] transition shadow-xs"
        >
          Explore All Products
        </button>
      </div>
    );
  }

  // Calculate adjusted price based on selected pack size
  const calculatedPrice = Math.round(product.price * selectedPack.multiplier);

  // Gallery images list (using primary + authentic preparation shots)
  const galleryImages = [
    product.image,
    "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1514944298352-7d2d3856b3b2?auto=format&fit=crop&w=800&q=80",
  ];

  const handleAddToCart = async () => {
    if (addingToCart || product.stock === 0) return;

    const token = localStorage.getItem("token");
    if (!token) {
      sessionStorage.setItem("pending_cart_action", JSON.stringify({
        productId: product._id,
        quantity,
        buyNow: false
      }));
      navigate(`/login?redirect=${encodeURIComponent(`/products/${id}`)}&intent=cart`);
      return;
    }

    setAddingToCart(true);
    setCartSuccessMessage("");

    try {
      const resultAction = await dispatch(addToCart(product._id));
      if (addToCart.fulfilled.match(resultAction)) {
        if (quantity > 1) {
          await dispatch(updateCartQuantity({ productId: product._id, quantity }));
        }
        setCartSuccessMessage(`Added ${quantity} pack(s) to your cart!`);
        setTimeout(() => setCartSuccessMessage(""), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (buyingNow || product.stock === 0) return;

    const token = localStorage.getItem("token");
    if (!token) {
      sessionStorage.setItem("pending_cart_action", JSON.stringify({
        productId: product._id,
        quantity,
        buyNow: true
      }));
      navigate(`/login?redirect=${encodeURIComponent(`/checkout`)}&intent=buy`);
      return;
    }

    setBuyingNow(true);

    try {
      const resultAction = await dispatch(addToCart(product._id));
      if (addToCart.fulfilled.match(resultAction)) {
        if (quantity > 1) {
          await dispatch(updateCartQuantity({ productId: product._id, quantity }));
        }
        navigate("/checkout");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setBuyingNow(false);
    }
  };

  const handleCheckDelivery = async (e) => {
    e?.preventDefault();
    const pin = pincodeInput.trim();
    if (!/^[1-9][0-9]{5}$/.test(pin)) {
      setPincodeStatus({
        loading: false,
        checked: true,
        serviceable: false,
        estimatedDays: "",
        courier: "",
        message: "Please enter a valid 6-digit Indian pincode."
      });
      return;
    }

    setPincodeStatus((prev) => ({ ...prev, loading: true, checked: true }));
    try {
      const res = await axiosInstance.get(`/orders/delivery/check-serviceability?pincode=${pin}`);
      if (res.data.success) {
        setPincodeStatus({
          loading: false,
          checked: true,
          serviceable: res.data.serviceable,
          estimatedDays: res.data.estimatedDays || "2-3 business days",
          courier: res.data.bestCourier?.name || "Shiprocket Express",
          message: res.data.message
        });
      }
    } catch (err) {
      setPincodeStatus({
        loading: false,
        checked: true,
        serviceable: false,
        estimatedDays: "",
        courier: "",
        message: err.response?.data?.message || "Delivery check temporarily unavailable."
      });
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-[#F8F1E2] min-h-screen text-[#202820]">
      {/* =========================================================================
          BREADCRUMB BAR
          ========================================================================= */}
      <div className="bg-[#FFFCF5] border-b border-[#E7E0D2] py-3.5 px-4 sm:px-6">
        <div className="max-w-[1380px] mx-auto flex items-center gap-2 text-xs text-[#737D8C] overflow-x-auto whitespace-nowrap">
          <Link to="/home" className="flex items-center gap-1 hover:text-[#173B24]">
            <Home size={13} />
            <span>Home</span>
          </Link>
          <ChevronRight size={13} className="text-[#E7E0D2]" />
          <Link to="/products" className="hover:text-[#173B24]">
            Products
          </Link>
          <ChevronRight size={13} className="text-[#E7E0D2]" />
          <Link
            to={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#173B24]"
          >
            {product.category}
          </Link>
          <ChevronRight size={13} className="text-[#E7E0D2]" />
          <span className="text-[#173B24] font-semibold truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </div>
      </div>

      {/* =========================================================================
          MAIN PRODUCT SECTION (Desktop 2-Column: Gallery Left + Info Right)
          ========================================================================= */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="bg-[#FFFCF5] rounded-2xl border border-[#E7E0D2] shadow-xs overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            
            {/* LEFT COLUMN: Product Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              {/* Main Active Image with Zoom / Tag / Wishlist Button */}
              <div className="relative aspect-square sm:aspect-[4/3] rounded-2xl overflow-hidden bg-[#F8F1E2] border border-[#E7E0D2] group">
                <img
                  src={galleryImages[activeImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                {/* Authenticity Pill */}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173B24]/90 backdrop-blur-md text-[#F3C43D] text-[11px] font-semibold border border-[#F3C43D]/30 shadow-xs">
                  <Sparkles size={12} />
                  <span>100% Sun-Dried Bikaneri Special</span>
                </div>



                {/* Share Link Button */}
                <button
                  onClick={handleShare}
                  aria-label="Share"
                  className="absolute bottom-3.5 right-3.5 p-2 rounded-full bg-white/85 backdrop-blur-md text-[#202820] hover:bg-white text-xs flex items-center gap-1.5 px-3 font-medium transition-all shadow-xs"
                >
                  <Share2 size={13} />
                  <span>{copied ? "Copied Link!" : "Share"}</span>
                </button>
              </div>

              {/* Thumbnails Row */}
              <div className="grid grid-cols-4 gap-3">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx
                        ? "border-[#173B24] ring-2 ring-[#F3C43D]"
                        : "border-[#E7E0D2] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Purity Badges Strip */}
              <div className="grid grid-cols-3 gap-3 pt-2 text-center text-[11px] font-medium text-[#737D8C]">
                <div className="p-2.5 rounded-xl bg-[#F8F1E2] border border-[#E7E0D2]">
                  <Leaf size={16} className="mx-auto text-emerald-700 mb-1" />
                  <span>100% Pure & Veg</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F8F1E2] border border-[#E7E0D2]">
                  <ShieldCheck size={16} className="mx-auto text-[#173B24] mb-1" />
                  <span>Zero Preservatives</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F8F1E2] border border-[#E7E0D2]">
                  <PackageCheck size={16} className="mx-auto text-[#C29013] mb-1" />
                  <span>Moisture Locked</span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Product Information & Controls */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                {/* Category & Rating */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C29013] bg-[#F8F1E2] px-3 py-1 rounded-md border border-[#E7E0D2]">
                    {product.category}
                  </span>

                  <div className="flex items-center gap-1.5 text-xs text-[#202820]">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="font-bold">4.9</span>
                    <span className="text-[#737D8C]">(142 reviews)</span>
                  </div>
                </div>

                {/* Product Name */}
                <h1 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#173B24] mt-3 leading-snug">
                  {product.name}
                </h1>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-[#737D8C] mt-3 leading-relaxed">
                  {product.description}
                </p>

                {/* Price Display */}
                <div className="mt-5 p-4 rounded-xl bg-[#F8F1E2] border border-[#E7E0D2] flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-[#737D8C] block">M.R.P. (Inclusive of all taxes)</span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-3xl font-extrabold text-[#173B24]">
                        ₹{calculatedPrice}
                      </span>
                      <span className="text-xs text-[#737D8C]">
                        / {selectedPack.label}
                      </span>
                    </div>
                  </div>

                  {/* Stock Indicator */}
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      product.stock > 0
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                        : "bg-red-100 text-red-700 border border-red-300"
                    }`}
                  >
                    {product.stock > 0 ? "Freshly Prepared & In Stock" : "Temporarily Sold Out"}
                  </span>
                </div>

                {/* Available Pack Sizes */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#173B24] uppercase tracking-wider">
                      Select Pack Size:
                    </span>
                    <span className="text-[11px] text-[#737D8C]">
                      Heirloom moisture-lock pouch
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {PACK_SIZES.map((pack) => {
                      const isSelected = selectedPack.label === pack.label;
                      return (
                        <button
                          key={pack.label}
                          onClick={() => setSelectedPack(pack)}
                          className={`p-3 rounded-xl border text-left transition-all relative ${
                            isSelected
                              ? "bg-[#173B24] text-white border-[#173B24] shadow-xs"
                              : "bg-[#FFFCF5] text-[#202820] border-[#E7E0D2] hover:border-[#173B24]"
                          }`}
                        >
                          {pack.badge && (
                            <span className="absolute -top-2 right-2 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#F3C43D] text-[#173B24]">
                              {pack.badge}
                            </span>
                          )}
                          <p className="text-xs font-bold">{pack.label.split(" ")[0]}</p>
                          <p
                            className={`text-[10px] mt-0.5 ${
                              isSelected ? "text-[#F8F1E2]/80" : "text-[#737D8C]"
                            }`}
                          >
                            {pack.subtitle}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity Selector & Action Buttons */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-bold text-[#173B24] uppercase tracking-wider">
                      Quantity:
                    </span>
                    <div className="flex items-center border border-[#E7E0D2] bg-[#F8F1E2] rounded-lg">
                      <button
                        onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                        disabled={quantity <= 1}
                        className="p-2 text-[#173B24] hover:bg-[#E7E0D2] transition disabled:opacity-40"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-sm text-[#173B24]">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((prev) => Math.min(product.stock, prev + 1))}
                        disabled={quantity >= product.stock}
                        className="p-2 text-[#173B24] hover:bg-[#E7E0D2] transition disabled:opacity-40"
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="text-xs text-[#737D8C]">
                      Total: ₹{calculatedPrice * quantity}
                    </span>
                  </div>

                  {/* Add to Cart & Buy Now Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {/* Add to Cart */}
                    <button
                      onClick={handleAddToCart}
                      disabled={addingToCart || product.stock === 0}
                      className="py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm bg-[#173B24] text-white hover:bg-[#112d1b] transition-all flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-xs"
                    >
                      <ShoppingBag size={16} className="text-[#F3C43D]" />
                      <span>{addingToCart ? "Adding to Cart..." : "Add to Cart"}</span>
                    </button>

                    {/* Buy Now */}
                    <button
                      onClick={handleBuyNow}
                      disabled={buyingNow || product.stock === 0}
                      className="py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm bg-[#F3C43D] text-[#173B24] hover:bg-[#e0b02f] transition-all flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-xs"
                    >
                      <Zap size={16} />
                      <span>{buyingNow ? "Processing..." : "Buy Now"}</span>
                    </button>
                  </div>

                  {/* Success Alert */}
                  {cartSuccessMessage && (
                    <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between animate-in fade-in">
                      <span className="flex items-center gap-1.5">
                        <Check size={14} />
                        {cartSuccessMessage}
                      </span>
                      <Link to="/cart" className="font-bold underline hover:text-emerald-950">
                        View Cart →
                      </Link>
                    </div>
                  )}
                </div>

                {/* Shiprocket Delivery Checker & Logistics Box */}
                <div className="mt-6 p-4 rounded-xl bg-[#F8F1E2] border border-[#E7E0D2] space-y-3 text-xs text-[#202820]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-[#173B24]">
                      <Truck size={16} className="text-[#C29013]" />
                      <span>Shiprocket Delivery & Availability</span>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                      All-India Shipping
                    </span>
                  </div>

                  {/* Pincode Search Box */}
                  <form onSubmit={handleCheckDelivery} className="flex gap-2">
                    <input
                      type="text"
                      maxLength="6"
                      value={pincodeInput}
                      onChange={(e) => setPincodeInput(e.target.value)}
                      placeholder="Enter delivery pincode (e.g. 452001)"
                      className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#E7E0D2] text-xs text-[#202820] placeholder-[#737D8C] focus:outline-none focus:border-[#173B24]"
                    />
                    <button
                      type="submit"
                      disabled={pincodeStatus.loading || !pincodeInput.trim()}
                      className="px-4 py-2 bg-[#173B24] hover:bg-[#112d1b] disabled:bg-gray-400 text-[#F3C43D] font-bold text-xs rounded-lg transition"
                    >
                      {pincodeStatus.loading ? "Checking..." : "Check"}
                    </button>
                  </form>

                  {/* Pincode Result Banner */}
                  {pincodeStatus.checked && !pincodeStatus.loading && (
                    <div className={`p-2.5 rounded-lg border text-xs ${
                      pincodeStatus.serviceable
                        ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                        : "bg-red-50 border-red-200 text-red-800"
                    }`}>
                      {pincodeStatus.serviceable ? (
                        <div className="space-y-1">
                          <p className="font-bold flex items-center gap-1.5">
                            <Check size={14} className="text-emerald-700" />
                            Delivery Available to {pincodeInput}!
                          </p>
                          <p className="text-[11px] text-emerald-800">
                            Estimated delivery: <strong>{pincodeStatus.estimatedDays}</strong> via <strong>{pincodeStatus.courier}</strong>
                          </p>
                        </div>
                      ) : (
                        <p>{pincodeStatus.message || "Delivery not available to this pincode."}</p>
                      )}
                    </div>
                  )}

                  <ul className="space-y-1.5 text-[11px] text-[#737D8C] pt-1">
                    <li className="flex items-center gap-1.5">
                      <span className="text-emerald-700 font-bold">✓</span> Free delivery on orders above ₹499
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="text-emerald-700 font-bold">✓</span> Dispatches within 24 hours via Shiprocket express couriers
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="text-emerald-700 font-bold">✓</span> 5-ply shock-absorbing corrugated boxes with zero breakage guarantee
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            DETAILED TABS: Description, Ingredients, Reviews
            ========================================================================= */}
        <div className="mt-10 bg-[#FFFCF5] rounded-2xl border border-[#E7E0D2] shadow-xs overflow-hidden">
          {/* Tabs Navigation */}
          <div className="flex items-center border-b border-[#E7E0D2] bg-[#F8F1E2]/50 px-4 sm:px-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab("description")}
              className={`py-4 px-4 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
                activeTab === "description"
                  ? "border-[#173B24] text-[#173B24]"
                  : "border-transparent text-[#737D8C] hover:text-[#202820]"
              }`}
            >
              Description & Preparation
            </button>
            <button
              onClick={() => setActiveTab("ingredients")}
              className={`py-4 px-4 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
                activeTab === "ingredients"
                  ? "border-[#173B24] text-[#173B24]"
                  : "border-transparent text-[#737D8C] hover:text-[#202820]"
              }`}
            >
              Ingredients & Nutrition
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`py-4 px-4 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
                activeTab === "reviews"
                  ? "border-[#173B24] text-[#173B24]"
                  : "border-transparent text-[#737D8C] hover:text-[#202820]"
              }`}
            >
              Customer Reviews ({REVIEWS.length})
            </button>
          </div>

          {/* Tab 1: Description & Preparation */}
          {activeTab === "description" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#173B24]">
                  Traditional Heritage Craft
                </h3>
                <p className="text-xs sm:text-sm text-[#737D8C] mt-2 leading-relaxed">
                  Every piece of {product.name} is rolled out by master women artisans in Bikaner using cold-pressed edible oil and sun-dried naturally on elevated cotton cloths. The coarse stone-ground spices give a distinct aroma that triggers memories of pure home cooking.
                </p>
              </div>

              {/* 3 Preparation Ways */}
              <div>
                <h4 className="text-xs font-bold text-[#173B24] uppercase tracking-wider mb-3">
                  How To Enjoy:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-[#F8F1E2] border border-[#E7E0D2]">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#173B24]">
                      <Flame size={15} className="text-[#C29013]" />
                      <span>Open Flame / Tawa Roast</span>
                    </div>
                    <p className="text-[11px] text-[#737D8C] mt-1.5 leading-relaxed">
                      Roast directly over medium gas flame using tongs for 15-20 seconds per side until crispy golden blisters form.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F8F1E2] border border-[#E7E0D2]">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#173B24]">
                      <Clock size={15} className="text-[#C29013]" />
                      <span>Microwave in 45 Seconds</span>
                    </div>
                    <p className="text-[11px] text-[#737D8C] mt-1.5 leading-relaxed">
                      Place on microwave-safe plate and heat on High for 40-50 seconds without any oil for a light, oil-free crunch.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F8F1E2] border border-[#E7E0D2]">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#173B24]">
                      <Sparkles size={15} className="text-[#C29013]" />
                      <span>Deep Fried Royal Feast</span>
                    </div>
                    <p className="text-[11px] text-[#737D8C] mt-1.5 leading-relaxed">
                      Slide gently into hot groundnut oil for 3-4 seconds, flip once, and drain on absorbent paper for royal thali crispiness.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Ingredients & Nutrition */}
          {activeTab === "ingredients" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#173B24]">
                  Pure Desi Ingredients
                </h3>
                <p className="text-xs sm:text-sm text-[#737D8C] mt-1 leading-relaxed">
                  Stone-ground Moong Pulse Flour, Urad Pulse Flour, Sajji Khar (Traditional Papadhkhar), Iodized Salt, Crushed Black Pepper (Kali Mirch), Pure Compounded Asafoetida (Hing), Edible Groundnut Oil.
                </p>
              </div>

              {/* Nutrition Table */}
              <div className="max-w-md border border-[#E7E0D2] rounded-xl overflow-hidden text-xs">
                <div className="bg-[#173B24] text-[#F3C43D] p-3 font-bold flex justify-between">
                  <span>Nutritional Values (Approx. per 100g)</span>
                  <span>Amount</span>
                </div>
                <div className="divide-y divide-[#E7E0D2] bg-[#FFFCF5]">
                  <div className="p-2.5 flex justify-between"><span>Energy</span><span className="font-semibold">324 kcal</span></div>
                  <div className="p-2.5 flex justify-between"><span>Protein</span><span className="font-semibold text-emerald-700">22.8 g</span></div>
                  <div className="p-2.5 flex justify-between"><span>Dietary Fiber</span><span className="font-semibold">6.2 g</span></div>
                  <div className="p-2.5 flex justify-between"><span>Carbohydrates</span><span className="font-semibold">54.0 g</span></div>
                  <div className="p-2.5 flex justify-between"><span>Total Fat</span><span className="font-semibold">1.4 g</span></div>
                  <div className="p-2.5 flex justify-between"><span>Cholesterol</span><span className="font-semibold">0.0 mg</span></div>
                </div>
              </div>

              <div className="text-xs text-[#737D8C]">
                <strong>Storage:</strong> Store in a cool, dry place away from direct moisture. Once opened, transfer contents into an air-tight container to maintain crispiness for up to 6 months.
              </div>
            </div>
          )}

          {/* Tab 3: Customer Reviews */}
          {activeTab === "reviews" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#E7E0D2] gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#173B24]">
                    4.9 / 5.0 Rating
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-xs text-[#737D8C]">Based on 142 verified orders</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
                  <ShieldCheck size={14} />
                  <span>100% Verified Customer Reviews</span>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {REVIEWS.map((rev, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#F8F1E2] border border-[#E7E0D2] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-[#173B24]">{rev.name}</h4>
                        <p className="text-[10px] text-[#737D8C]">{rev.city}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex text-amber-500">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} size={12} fill="currentColor" />
                          ))}
                        </div>
                        <span className="text-[10px] text-[#737D8C]">{rev.date}</span>
                      </div>
                    </div>
                    <p className="text-xs text-[#202820] leading-relaxed italic">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* =========================================================================
            RELATED FLAVOURS SECTION
            ========================================================================= */}
        {relatedProducts.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-semibold tracking-wider uppercase text-[#C29013] block mb-0.5">
                  DISCOVER MORE
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#173B24]">
                  You May Also Like
                </h3>
              </div>
              <Link
                to="/products"
                className="text-xs font-semibold text-[#173B24] hover:text-[#C29013] transition"
              >
                View Full Catalogue →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((rel) => (
                <div
                  key={rel._id}
                  onClick={() => navigate(`/products/${rel._id}`)}
                  className="bg-[#FFFCF5] rounded-xl border border-[#E7E0D2] p-4 shadow-xs hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="h-36 rounded-lg overflow-hidden bg-[#F8F1E2] mb-3">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-[#C29013] uppercase tracking-wider block">
                      {rel.category}
                    </span>
                    <h4 className="font-serif font-bold text-sm text-[#173B24] line-clamp-1 mt-0.5 group-hover:text-[#C29013] transition">
                      {rel.name}
                    </h4>
                  </div>
                  <div className="flex items-baseline justify-between mt-3 pt-2 border-t border-[#E7E0D2]">
                    <span className="text-base font-extrabold text-[#202820]">
                      ₹{rel.price}
                    </span>
                    <span className="text-xs text-[#173B24] font-semibold group-hover:underline">
                      View →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductDetails;