import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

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

const ProtectedLayout = ({ children }) => (
  <PrivateRoute>
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1 flex flex-col">
        {children}
      </div>
      <Footer />
    </div>
  </PrivateRoute>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#F8F1E2] text-[#202820] selection:bg-[#F3C43D] selection:text-[#173B24]">
        <main className="flex-1 flex flex-col">
          <Routes>
            {/* Root */}
            <Route path="/" element={<RootRoute />} />

            {/* Public Routes */}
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

            {/* Home */}
            <Route
              path="/home"
              element={
                <ProtectedLayout>
                  <Home />
                </ProtectedLayout>
              }
            />

            {/* About Us */}
            <Route
              path="/about"
              element={
                <ProtectedLayout>
                  <About />
                </ProtectedLayout>
              }
            />

            {/* Products */}
            <Route
              path="/products"
              element={
                <ProtectedLayout>
                  <Products />
                </ProtectedLayout>
              }
            />

            {/* Product Details */}
            <Route
              path="/products/:id"
              element={
                <ProtectedLayout>
                  <ProductDetails />
                </ProtectedLayout>
              }
            />



            {/* Cart */}
            <Route
              path="/cart"
              element={
                <ProtectedLayout>
                  <Cart />
                </ProtectedLayout>
              }
            />

            {/* Checkout */}
            <Route
              path="/checkout"
              element={
                <ProtectedLayout>
                  <Checkout />
                </ProtectedLayout>
              }
            />

            {/* Order Confirmation */}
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

            {/* My Orders List */}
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