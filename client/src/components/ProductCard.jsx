import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ShoppingBag, ArrowRight, Check } from "lucide-react";
import { addToCart, selectCartItems } from "../redux/cartSlice";

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();

    const cartItems = useSelector(selectCartItems);
    const cartItem = cartItems.find(
        (item) => (item.product?._id || item.product) === product._id
    );
    const isInCart = Boolean(cartItem);

    const [addingToCart, setAddingToCart] = useState(false);
    const [cartError, setCartError] = useState("");
    const [addedSuccess, setAddedSuccess] = useState(false);

    const handleAddToCart = async () => {
        if (addingToCart || product.stock === 0) return;

        const token = localStorage.getItem("token");
        if (!token) {
            sessionStorage.setItem("pending_cart_action", JSON.stringify({
                productId: product._id,
                quantity: 1
            }));
            const redirectUrl = `${location.pathname}${location.search}`;
            navigate(`/login?redirect=${encodeURIComponent(redirectUrl)}&intent=cart`);
            return;
        }

        if (cartItem && cartItem.quantity >= product.stock) {
            setCartError("Reached maximum available stock");
            return;
        }

        setAddingToCart(true);
        setCartError("");

        try {
            const resultAction = await dispatch(addToCart(product._id));
            if (addToCart.rejected.match(resultAction)) {
                setCartError(resultAction.payload || "Failed to add to cart");
            } else {
                setAddedSuccess(true);
                setTimeout(() => setAddedSuccess(false), 2000);
            }
        } catch (error) {
            setCartError("Failed to add to cart");
        } finally {
            setAddingToCart(false);
        }
    };

    return (
        <div className="bg-[#FFFCF5] rounded-xl border border-[#E7E0D2] shadow-xs card-hover-lift flex flex-col justify-between overflow-hidden group">
            {/* Top Section */}
            <div>
                {/* Product Image */}
                <div
                    className="relative h-48 sm:h-52 bg-[#F8F1E2] overflow-hidden cursor-pointer"
                    onClick={() => navigate(`/products/${product._id}`)}
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Category Label */}
                    <span className="absolute top-2.5 left-2.5 text-[10.5px] font-bold px-2.5 py-1 rounded-md bg-[#173B24]/90 backdrop-blur-sm text-[#F3C43D] border border-[#F3C43D]/30 shadow-xs">
                        {product.category}
                    </span>

                    {/* Quick view overlay on hover */}
                    <div className="absolute inset-0 bg-[#173B24]/0 group-hover:bg-[#173B24]/10 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm text-[#173B24] text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm">
                            View Details
                        </span>
                    </div>
                </div>

                {/* Product Information */}
                <div className="p-4 sm:p-5 pb-2">
                    <h3
                        onClick={() => navigate(`/products/${product._id}`)}
                        className="font-serif font-bold text-base text-[#173B24] hover:text-[#C29013] transition-colors cursor-pointer line-clamp-1"
                        title={product.name}
                    >
                        {product.name}
                    </h3>

                    {product.description && (
                        <p className="text-xs text-[#737D8C] line-clamp-2 mt-1 leading-relaxed">
                            {product.description}
                        </p>
                    )}

                    <div className="flex items-baseline justify-between mt-3">
                        <div>
                            <span className="text-xl font-extrabold text-[#202820]">
                                ₹{product.price.toLocaleString("en-IN")}
                            </span>
                            <span className="text-xs text-[#737D8C] ml-1">/ pack</span>
                        </div>

                        <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                product.stock > 0
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : "bg-red-50 text-red-600 border border-red-200"
                            }`}
                        >
                            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                        </span>
                    </div>
                </div>
            </div>

            {/* Actions Section */}
            <div className="p-4 sm:p-5 pt-0 space-y-2 mt-2">
                {/* Add to Cart Button */}
                <button
                    onClick={handleAddToCart}
                    disabled={
                        addingToCart ||
                        product.stock === 0 ||
                        (cartItem && cartItem.quantity >= product.stock)
                    }
                    className={`w-full py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-xs ${
                        addedSuccess
                            ? "bg-emerald-600 text-white"
                            : "bg-[#173B24] hover:bg-[#112d1b] text-white"
                    }`}
                >
                    {addedSuccess ? (
                        <>
                            <Check size={15} />
                            <span>Added to Cart!</span>
                        </>
                    ) : (
                        <>
                            <ShoppingBag size={15} className="text-[#F3C43D]" />
                            <span>
                                {addingToCart
                                    ? "Adding..."
                                    : product.stock === 0
                                    ? "Out of Stock"
                                    : isInCart
                                    ? "Add Another Pack"
                                    : "Add to Cart"}
                            </span>
                        </>
                    )}
                </button>

                {/* Cart Error */}
                {cartError && (
                    <p className="text-xs text-red-600 text-center">
                        {cartError}
                    </p>
                )}

                {/* View Details */}
                <button
                    onClick={() => navigate(`/products/${product._id}`)}
                    className="w-full text-[#173B24] hover:text-[#C29013] py-1 text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                >
                    <span>View Ingredients & Details</span>
                    <ArrowRight size={13} />
                </button>
            </div>
        </div>
    );
};

export default ProductCard;