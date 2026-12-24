import { Routes, Route } from "react-router-dom";
import PagePlaceholder from "../components/common/PagePlaceholder";
import AdminLayout from "../layouts/AdminLayout";
import AccountLayout from "../layouts/AccountLayout";
import AuthLayout from "../layouts/AuthLayout";
import StoreLayout from "../layouts/StoreLayout";
import Home from "../pages/store/Home";
import CategoryDetails from "../pages/store/CategoryDetails";
import Categories from "../pages/store/Categories";
import Shop from "../pages/store/Shop";
import ProductDetails from "../pages/store/ProductDetails";
import Cart from "../pages/store/Cart";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "../pages/account/Dashboard";
import Profile from "../pages/account/Profile";
import Orders from "../pages/account/Orders";
import OrderDetails from "../pages/account/OrderDetails";
import Addresses from "../pages/account/Addresses";
import AddressForm from "../pages/account/AddressForm";
import Checkout from "../pages/store/Checkout";
import PaymentResult from "../pages/store/PaymentResult";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Store Routes */}
      <Route element={<StoreLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="categories" element={<Categories />} />
        <Route path="category/:slug" element={<CategoryDetails />} />
        <Route path="product/:slug" element={<ProductDetails />} />
        <Route path="search" element={<PagePlaceholder title="Search Results" />} />
        <Route path="deals" element={<PagePlaceholder title="Deals" />} />
        <Route path="new-arrivals" element={<PagePlaceholder title="New Arrivals" />} />
        <Route path="best-sellers" element={<PagePlaceholder title="Best Sellers" />} />
        <Route path="brands" element={<PagePlaceholder title="Brands" />} />
        <Route path="brand/:slug" element={<PagePlaceholder title="Brand Products" />} />
        <Route element={<ProtectedRoute />}>
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="payment/result" element={<PaymentResult />} />
        </Route>
        <Route path="wishlist" element={<PagePlaceholder title="Wishlist" />} />
      </Route>

      {/* Authentication Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* Account Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/account" element={<AccountLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:id" element={<OrderDetails />} />
          <Route path="addresses" element={<Addresses />} />
          <Route path="addresses/new" element={<AddressForm />} />
          <Route path="addresses/:id" element={<AddressForm />} />
        </Route>
      </Route>
      {/* Admin Routes */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<PagePlaceholder title="Admin Dashboard" />} />

          <Route path="products" element={<PagePlaceholder title="Products" />} />
          <Route path="products/create" element={<PagePlaceholder title="Add Product" />} />
          <Route path="products/:id/edit" element={<PagePlaceholder title="Edit Product" />} />

          <Route path="categories" element={<PagePlaceholder title="Categories" />} />
          <Route path="categories/create" element={<PagePlaceholder title="Add Category" />} />

          <Route path="orders" element={<PagePlaceholder title="Orders" />} />
          <Route path="orders/:id" element={<PagePlaceholder title="Order Details" />} />

          <Route path="customers" element={<PagePlaceholder title="Customers" />} />
          <Route path="customers/:id" element={<PagePlaceholder title="Customer Details" />} />

          <Route path="inventory" element={<PagePlaceholder title="Inventory" />} />
          <Route path="payments" element={<PagePlaceholder title="Payments" />} />
          <Route path="coupons" element={<PagePlaceholder title="Coupons & Discounts" />} />
          <Route path="banners" element={<PagePlaceholder title="Banners" />} />
          <Route path="reports" element={<PagePlaceholder title="Reports" />} />
          <Route path="settings" element={<PagePlaceholder title="Settings" />} />
        </Route>
      </Route>
      {/* 404 */}
      <Route path="*" element={<PagePlaceholder title="404 - Page Not Found" description="The page you're looking for doesn't exist." />} />
    </Routes>
  );
};

export default AppRoutes;