import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "./App.css";
import Brands from "./components/dashboard/Brands";
import Category from "./components/dashboard/Category";
import DashboardHome from "./components/dashboard/DashboardHome";
import Order from "./components/dashboard/Order";
import Product from "./components/dashboard/Product";
import Checkout from "./pages/Checkout";
import DasboardLayout from "./pages/Dasboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import OrderHistory from "./pages/OrderHistory";
import OTP from "./pages/OTP";
import ProductAll from "./pages/ProductAll";
import ProductDetail from "./pages/ProductDetail";
import Register from "./pages/Register";
import PrivateRoute from "./routes/PrivateRoute";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product-details/:slug" element={<ProductDetail />} />
        <Route path="/check-out" element={<Checkout />} />
        <Route path="/order-history" element={<OrderHistory />} />
        <Route path="/products-all" element={<ProductAll />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<OTP />} />

        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<DasboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="products" element={<Product />} />
            <Route path="brands" element={<Brands />} />

            <Route path="categories" element={<Category />} />
            <Route path="orders" element={<Order />} />
          </Route>
        </Route>
      </Routes>
      <ToastContainer />
    </Router>
  );
}

export default App;
