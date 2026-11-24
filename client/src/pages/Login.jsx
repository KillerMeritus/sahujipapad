import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { axiosInstance } from "../axiosCalls/axios";
import { useDispatch } from "react-redux";
import { fetchCart, addToCart, updateCartQuantity } from "../redux/cartSlice";
import { Eye, EyeOff, LogIn, Sparkles, ShoppingBag } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const redirect = searchParams.get("redirect") || "/home";
  const intent = searchParams.get("intent");

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loader, setLoader] = useState(false);
  const [err, setErr] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (err) setErr(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoader(true);
    setErr(null);
    try {
      const res = await axiosInstance.post("customers/login", formData);
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
      }

      // Execute pending cart/purchase action if user clicked Add to Cart or Buy Now as a guest
      const pendingActionStr = sessionStorage.getItem("pending_cart_action");
      if (pendingActionStr) {
        try {
          const pendingAction = JSON.parse(pendingActionStr);
          sessionStorage.removeItem("pending_cart_action");

          if (pendingAction.productId) {
            await dispatch(addToCart(pendingAction.productId));
            if (pendingAction.quantity && pendingAction.quantity > 1) {
              await dispatch(
                updateCartQuantity({
                  productId: pendingAction.productId,
                  quantity: pendingAction.quantity,
                })
              );
            }
          }

          if (pendingAction.buyNow) {
            navigate("/checkout", { replace: true });
            return;
          }
        } catch (storageErr) {
          console.error("Pending cart action error:", storageErr);
        }
      }

      await dispatch(fetchCart());
      navigate(redirect, { replace: true });
    } catch (error) {
      setLoader(false);
      setErr(error.response?.data?.message || error.message || "Login failed. Please try again.");
    }
  };

  const registerLink = `/register?redirect=${encodeURIComponent(redirect)}${intent ? `&intent=${encodeURIComponent(intent)}` : ""}`;

  return (
    <div className="min-h-screen bg-[#F8F1E2] flex items-center justify-center px-4 py-12">

      {/* Card */}
      <div className="w-full max-w-md">

        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex flex-col items-center group">
            <div className="flex items-center gap-2">
              <span className="font-serif text-3xl font-extrabold text-[#173B24] tracking-tight group-hover:text-[#112d1b] transition">
                SAHU JI <span className="text-[#C29013]">PAPAD</span>
              </span>
              <Sparkles size={16} className="text-[#F3C43D]" />
            </div>
            <span className="text-[11px] font-medium tracking-widest uppercase text-[#737D8C] mt-0.5">
              Pure Taste • Royal Crunch • Estd. 1984
            </span>
          </Link>
        </div>

        <div className="bg-[#FFFCF5] rounded-2xl border border-[#E7E0D2] shadow-sm overflow-hidden">

          {/* Top accent strip */}
          <div className="h-1 bg-gradient-to-r from-[#173B24] via-[#F3C43D] to-[#173B24]"></div>

          <div className="p-8">
            <div className="text-center mb-6">
              <h1 className="font-serif text-2xl font-bold text-[#173B24]">Welcome Back</h1>
              <p className="text-xs text-[#737D8C] mt-1">Sign in to continue your Sahu Ji Papad experience</p>
            </div>

            {/* Context Notice for Guests attempting to buy/add-to-cart */}
            {intent && (
              <div className="mb-5 p-3.5 bg-amber-50/90 border border-[#F3C43D]/60 text-[#173B24] rounded-xl text-xs font-medium flex items-center gap-2.5 shadow-2xs">
                <ShoppingBag size={18} className="text-[#C29013] shrink-0" />
                <span>
                  {intent === "buy"
                    ? "Please sign in to proceed directly with your express purchase."
                    : "Please sign in to add delicious papads to your cart and place your order."}
                </span>
              </div>
            )}

            {/* Error Banner */}
            {err && (
              <div className="mb-5 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-medium flex items-center gap-2">
                <span>⚠</span>
                <span>{err}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div>
                <label htmlFor="login-email" className="block text-xs font-semibold text-[#173B24] mb-1.5 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  id="login-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[#E7E0D2] bg-[#F8F1E2] text-[#202820] text-sm placeholder-[#B0A99A] focus:outline-none focus:border-[#173B24] focus:ring-2 focus:ring-[#173B24]/20 transition"
                />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="login-password" className="block text-xs font-semibold text-[#173B24] mb-1.5 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="login-password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full pl-4 pr-11 py-3 rounded-xl border border-[#E7E0D2] bg-[#F8F1E2] text-[#202820] text-sm placeholder-[#B0A99A] focus:outline-none focus:border-[#173B24] focus:ring-2 focus:ring-[#173B24]/20 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#737D8C] hover:text-[#173B24] transition"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                id="login-submit-btn"
                disabled={loader}
                className="w-full py-3.5 bg-[#173B24] hover:bg-[#112d1b] disabled:bg-[#4a6e57] text-white font-bold text-sm rounded-xl transition shadow-xs flex items-center justify-center gap-2 mt-2"
              >
                {loader ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <LogIn size={16} />
                    <span>Sign In</span>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-[#E7E0D2]"></div>
              <span className="text-[11px] font-medium text-[#B0A99A] uppercase tracking-wider">or</span>
              <div className="flex-1 h-px bg-[#E7E0D2]"></div>
            </div>

            {/* Register Link */}
            <p className="text-center text-xs text-[#737D8C]">
              New to Sahu Ji Papad?{" "}
              <Link to={registerLink} className="font-bold text-[#173B24] hover:text-[#C29013] transition underline underline-offset-2">
                Create an Account
              </Link>
            </p>
          </div>
        </div>

        {/* Trust line */}
        <p className="text-center text-[11px] text-[#B0A99A] mt-5">
          🔒 Secure login · Your data is protected
        </p>
      </div>
    </div>
  );
};

export default Login;
