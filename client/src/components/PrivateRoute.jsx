import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { axiosInstance } from "../axiosCalls/axios";
import { fetchCart } from "../redux/cartSlice";
import { fetchWishlist } from "../redux/wishlistSlice";

const PrivateRoute = ({ children }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setAuthenticated(false);
        setLoading(false);
        return;
      }
      try {
        await axiosInstance.get("/customers/me");
        setAuthenticated(true);
        dispatch(fetchCart());
        dispatch(fetchWishlist());
      } catch (err) {
        localStorage.removeItem("token");
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center bg-[#F8F1E2] text-[#173B24]">
        <div className="w-10 h-10 border-4 border-[#173B24] border-t-[#F3C43D] rounded-full animate-spin"></div>
        <p className="mt-3 font-serif text-sm">Verifying access...</p>
      </div>
    );
  }

  const redirectTarget = `/login?redirect=${encodeURIComponent(location.pathname + location.search)}`;

  return authenticated ? children : <Navigate to={redirectTarget} replace />;
};

export default PrivateRoute;