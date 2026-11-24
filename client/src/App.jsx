import React from "react";
import AdminRoute from "./components/AdminRoute";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Navbar from "./components/navbar";
import RootRoute from "./components/RootRoute";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";

import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import About from "./pages/About";

import PrivateRoute from "./components/PrivateRoute";
import PublicRoute from "./components/PublicRoute";
import Footer from "./components/Footer";

// Universal Store Layout with Navbar & Footer for customer browsing
const StoreLayout = ({ children }) => {
  const { state } = useLocation();
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {state?.notice && <p role="alert" className="bg-red-100 px-5 py-3 text-center text-red-900">{state.notice}</p>}
      <div className="flex-1 flex flex-col">
        {children}
      </div>
      <Footer />
    </div>
  );
};

// Protected Layout: Only for user actions requiring login (Cart, Checkout, Orders)
const ProtectedLayout = ({ children }) => (
  <PrivateRoute>
    <StoreLayout>
      {children}
    </StoreLayout>
  </PrivateRoute>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#F8F1E2] text-[#202820] selection:bg-[#F3C43D] selection:text-[#173B24]">
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/admin" element={<AdminRoute />}>
              <Route element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="orders" element={<AdminOrders />} />
              </Route>
            </Route>
            {/* Root & Home - Accessible to all (Guests & Logged-in) */}
            <Route path="/" element={<RootRoute />} />
            <Route
              path="/home"
              element={
                <StoreLayout>
                  <Home />
                </StoreLayout>
              }
            />

            {/* Public Catalog & Brand Pages - Freely Browseable without Login */}
            <Route
              path="/products"
              element={
                <StoreLayout>
                  <Products />
                </StoreLayout>
              }
            />
            <Route
              path="/products/:id"
              element={
                <StoreLayout>
                  <ProductDetails />
                </StoreLayout>
              }
            />
            <Route
              path="/about"
              element={
                <StoreLayout>
                  <About />
                </StoreLayout>
              }
            />

            {/* Authentication Routes for Guests */}
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              }
            />
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />

            {/* Protected Purchase & Account Routes - Login Required */}
            <Route
              path="/cart"
              element={
                <ProtectedLayout>
                  <Cart />
                </ProtectedLayout>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedLayout>
                  <Checkout />
                </ProtectedLayout>
              }
            />
            <Route
              path="/order-success/:id"
              element={
                <ProtectedLayout>
                  <OrderSuccess />
                </ProtectedLayout>
              }
            />
            <Route
              path="/orders/:id"
              element={
                <ProtectedLayout>
                  <OrderSuccess />
                </ProtectedLayout>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedLayout>
                  <Orders />
                </ProtectedLayout>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;