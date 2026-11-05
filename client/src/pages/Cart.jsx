import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Home,
  ChevronRight,
  ArrowRight,
  Truck,
  ShieldCheck,
  Tag,
  PackageOpen,
} from "lucide-react";
import {
  selectCartItems,
  selectCartLoading,
  selectCartError,
  selectCartTotalCount,
  selectCartSubtotal,
  updateCartQuantity,
  removeFromCart,
  fetchCart,
} from "../redux/cartSlice";

const FREE_DELIVERY_THRESHOLD = 499;

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);
  const loading = useSelector(selectCartLoading);
  const cartError = useSelector(selectCartError);
  const totalItems = useSelector(selectCartTotalCount);
  const subtotal = useSelector(selectCartSubtotal);

  const [actionLoadingId, setActionLoadingId] = useState(null);

  const deliveryCharges = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 60;
  const total = subtotal + deliveryCharges;
  const remainingForFree = FREE_DELIVERY_THRESHOLD - subtotal;

  const handleQuantityChange = async (productId, newQuantity, currentStock) => {
    if (newQuantity < 1 || newQuantity > currentStock) return;
    setActionLoadingId(productId);
    try {
      await dispatch(updateCartQuantity({ productId, quantity: newQuantity })).unwrap();
    } catch (err) {
      console.error("Failed to update quantity:", err);
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleRemove = async (productId) => {
    setActionLoadingId(productId);
    try {
      await dispatch(removeFromCart(productId)).unwrap();
    } catch (err) {
      console.error("Failed to remove item:", err);
    } finally {
      setActionLoadingId(null);
    }
  };

  // Loading State
  if (loading && cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#F8F1E2]">
        <div className="w-10 h-10 border-4 border-[#173B24] border-t-[#F3C43D] rounded-full animate-spin"></div>
        <p className="mt-4 font-serif text-base text-[#173B24] font-medium">Loading your cart...</p>
      </div>
    );
  }

  // Error State
  if (cartError && cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F8F1E2] px-4">
        <div className="text-center">
          <p className="text-base text-red-600 font-semibold">Unable to load your cart.</p>
          <button
            onClick={() => dispatch(fetchCart())}
            className="mt-4 bg-[#173B24] text-[#F3C43D] px-6 py-2.5 rounded-lg text-xs font-semibold hover:bg-[#112d1b] transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty State
  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#F8F1E2] flex items-center justify-center px-4">
        <div className="bg-[#FFFCF5] rounded-2xl border border-[#E7E0D2] p-12 sm:p-16 text-center max-w-md w-full shadow-xs">
          <div className="w-20 h-20 rounded-full bg-[#F8F1E2] border-2 border-[#E7E0D2] flex items-center justify-center mx-auto mb-5 text-[#737D8C]">
            <PackageOpen size={34} />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#173B24]">
            Your Cart is Empty
          </h2>
          <p className="text-xs sm:text-sm text-[#737D8C] mt-2 max-w-xs mx-auto leading-relaxed">
            You haven't added any papad varieties yet. Browse our authentic Bikaneri collection and fill your cart!
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 px-6 py-3 bg-[#173B24] text-[#F3C43D] font-bold text-xs rounded-lg hover:bg-[#112d1b] transition shadow-xs"
          >
            <ShoppingBag size={14} />
            <span>Browse All Varieties</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F1E2] min-h-screen text-[#202820]">

      {/* Page Header */}
      <div className="bg-[#FFFCF5] border-b border-[#E7E0D2] py-8 sm:py-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#737D8C] mb-4">
            <Link to="/home" className="flex items-center gap-1 hover:text-[#173B24] transition">
              <Home size={13} />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} className="text-[#E7E0D2]" />
            <span className="text-[#173B24] font-semibold">Shopping Cart</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#173B24]">
                Shopping Cart
              </h1>
              <p className="text-xs sm:text-sm text-[#737D8C] mt-1.5">
                {totalItems} {totalItems === 1 ? "pack" : "packs"} in your cart
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173B24] hover:text-[#C29013] transition"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Free Delivery Progress Bar */}
          {subtotal < FREE_DELIVERY_THRESHOLD && (
            <div className="mt-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-3">
              <Truck size={16} className="text-amber-700 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-amber-800 font-semibold">
                  Add ₹{remainingForFree} more for{" "}
                  <span className="font-extrabold text-emerald-700">FREE delivery</span>
                </p>
                <div className="mt-1.5 h-1.5 bg-amber-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-amber-700 shrink-0">
                ₹{subtotal} / ₹{FREE_DELIVERY_THRESHOLD}
              </span>
            </div>
          )}

          {subtotal >= FREE_DELIVERY_THRESHOLD && (
            <div className="mt-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs text-emerald-800 font-semibold">
              <Truck size={14} className="text-emerald-700" />
              <span>🎉 Congratulations! You qualify for <strong>FREE Delivery</strong></span>
            </div>
          )}
        </div>
      </div>

      {/* Cart Layout: Items Left + Summary Right */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10">

        {/* Inline Error Banner */}
        {cartError && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-medium">
            {cartError}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Left: Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const product = item.product || {};
              const isUpdating = actionLoadingId === product._id;
              const isMaxStock = item.quantity >= (product.stock || 0);
              const isMinQuantity = item.quantity <= 1;
              const lineTotal = (product.price || 0) * item.quantity;

              return (
                <div
                  key={product._id || item._id}
                  className={`bg-[#FFFCF5] rounded-2xl border border-[#E7E0D2] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start sm:items-center shadow-xs transition-all hover:shadow-md ${
                    isUpdating ? "opacity-70" : ""
                  }`}
                >
                  {/* Product Thumbnail */}
                  <div
                    onClick={() => navigate(`/products/${product._id}`)}
                    className="w-24 h-24 sm:w-28 sm:h-28 bg-[#F8F1E2] rounded-xl overflow-hidden shrink-0 cursor-pointer border border-[#E7E0D2] group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    {/* Name & Category */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C29013] block">
                          {product.category}
                        </span>
                        <h3
                          onClick={() => navigate(`/products/${product._id}`)}
                          className="font-serif font-bold text-sm sm:text-base text-[#173B24] hover:text-[#C29013] cursor-pointer transition line-clamp-1 mt-0.5"
                        >
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#737D8C] mt-0.5">
                          Unit Price: <span className="font-semibold text-[#202820]">₹{(product.price || 0).toLocaleString("en-IN")}</span>
                        </p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemove(product._id)}
                        disabled={isUpdating}
                        aria-label="Remove item"
                        className="p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition shrink-0 disabled:opacity-40"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Quantity Stepper & Line Total */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-[#E7E0D2] rounded-lg overflow-hidden bg-[#F8F1E2]">
                        <button
                          onClick={() => handleQuantityChange(product._id, item.quantity - 1, product.stock)}
                          disabled={isMinQuantity || isUpdating}
                          aria-label="Decrease"
                          className="px-3 py-2 text-[#173B24] hover:bg-[#E7E0D2] disabled:opacity-30 disabled:cursor-not-allowed transition"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="px-4 py-1.5 text-sm font-bold text-[#173B24] min-w-[40px] text-center bg-[#FFFCF5] border-x border-[#E7E0D2]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(product._id, item.quantity + 1, product.stock)}
                          disabled={isMaxStock || isUpdating}
                          aria-label="Increase"
                          className="px-3 py-2 text-[#173B24] hover:bg-[#E7E0D2] disabled:opacity-30 disabled:cursor-not-allowed transition"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      {/* Line Total */}
                      <div className="text-right">
                        {isUpdating ? (
                          <span className="text-xs text-[#737D8C] animate-pulse">Updating...</span>
                        ) : (
                          <span className="text-base sm:text-lg font-extrabold text-[#173B24]">
                            ₹{lineTotal.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Stock Warning */}
                    {isMaxStock && (
                      <p className="mt-1.5 text-[11px] text-amber-700 font-medium">
                        ⚠ Maximum available stock reached ({product.stock} packs)
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Order Summary Panel */}
          <div className="bg-[#FFFCF5] rounded-2xl border border-[#E7E0D2] shadow-xs p-6 sticky top-24">
            <h2 className="font-serif text-xl font-bold text-[#173B24] pb-4 border-b border-[#E7E0D2] flex items-center gap-2">
              <Tag size={18} className="text-[#C29013]" />
              Order Summary
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-[#737D8C]">
                <span>Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</span>
                <span className="font-semibold text-[#202820]">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between text-[#737D8C]">
                <span>Delivery Charges</span>
                <span className={`font-semibold ${deliveryCharges === 0 ? "text-emerald-700" : "text-[#202820]"}`}>
                  {deliveryCharges === 0 ? "FREE" : `₹${deliveryCharges}`}
                </span>
              </div>

              {deliveryCharges === 0 && (
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-medium py-1.5 px-2 bg-emerald-50 rounded-lg border border-emerald-200">
                  <Truck size={12} />
                  <span>Free delivery applied on this order</span>
                </div>
              )}

              <div className="pt-3 border-t border-[#E7E0D2] flex justify-between items-baseline">
                <span className="font-bold text-[#173B24] text-base">Total Payable</span>
                <span className="text-2xl font-extrabold text-[#173B24]">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 space-y-3">
              <button
                onClick={() => navigate("/checkout")}
                disabled={cartItems.length === 0}
                className="w-full py-3.5 bg-[#F3C43D] hover:bg-[#e0b02f] text-[#173B24] font-bold text-sm rounded-xl transition shadow-xs flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>

              <Link
                to="/products"
                className="block text-center text-xs font-semibold text-[#173B24] hover:text-[#C29013] py-2 transition"
              >
                ← Continue Shopping
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-5 pt-4 border-t border-[#E7E0D2] space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-[#737D8C]">
                <ShieldCheck size={14} className="text-[#173B24] shrink-0" />
                <span>100% Secure Payment Processing</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#737D8C]">
                <Truck size={14} className="text-[#173B24] shrink-0" />
                <span>Safe zero-breakage corrugated packaging</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
