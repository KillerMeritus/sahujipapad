import { useState } from "react";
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
        } catch {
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
                    className="relative aspect-square bg-[#FAF2E8] cursor-pointer"
                    onClick={() => navigate(`/products/${product._id}`)}
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="block h-full w-full object-contain"
                    />
                </div>

                {/* Product Information */}
                <div className="px-2.5 pt-2.5 pb-2 sm:px-5 sm:pt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#82620D]">
                        {product.category}
                    </p>
                    <h3
                        onClick={() => navigate(`/products/${product._id}`)}
                        className="font-serif font-bold text-sm text-[#173B24] sm:text-base hover:text-[#C29013] transition-colors cursor-pointer line-clamp-2 mt-0.5"
                        title={product.name}
                    >
                        {product.name}
                    </h3>

                    {product.description && (
                        <p className="text-xs text-[#737D8C] line-clamp-2 mt-1 leading-relaxed">
                            {product.description}
                        </p>
                    )}

                    <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-1">
                        <div>
                            <span className="text-base font-extrabold sm:text-xl text-[#202820]">
                                ₹{product.price.toLocaleString("en-IN")}
                            </span>
                            <span className="text-xs text-[#737D8C] ml-1">/ pack</span>
                        </div>

                        <span
                            className={`whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-medium sm:px-2 sm:text-xs ${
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
            <div className="mt-1 space-y-1 px-2.5 pb-2.5 sm:mt-2 sm:space-y-2 sm:px-5 sm:pb-5">
                {/* Add to Cart Button */}
                <button
                    onClick={handleAddToCart}
                    disabled={
                        addingToCart ||
                        product.stock === 0 ||
                        (cartItem && cartItem.quantity >= product.stock)
                    }
                    className={`min-h-11 w-full rounded-lg px-1.5 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-xs ${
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
                            <ShoppingBag size={15} className="shrink-0 text-[#F3C43D]" />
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
                    className="w-full text-[#173B24] hover:text-[#C29013] min-h-9 py-1 text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                >
                    <span>View details</span>
                    <ArrowRight aria-hidden="true" size={13} className="shrink-0" />
                </button>
            </div>
        </div>
    );
};

export default ProductCard;