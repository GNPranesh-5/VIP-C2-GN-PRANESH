import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Products from "./pages/Products/Products";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Cart from "./pages/Cart/Cart";
import Orders from "./pages/Orders/Orders";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import ManageProducts from "./pages/ManageProducts/ManageProducts";
import ManageOrders from "./pages/ManageOrders/ManageOrders";
import Checkout from "./pages/Checkout/Checkout";
import Profile from "./pages/Profile/Profile";
import Wishlist from "./pages/Wishlist/Wishlist";
import AdminUserManagement from "./pages/AdminUserManagement/AdminUserManagement";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";  

import AdminRoute from "./components/AdminRoute/AdminRoute";  
import AdminRegister from "./pages/AdminRegister/AdminRegister";
import AdminLogin from "./pages/AdminLogin/AdminLogin";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/admin-register" element={<AdminRegister />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route path="/products" element={<Products />} />

        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />

        <Route path="/cart" element={<Cart />} />

        <Route
            path="/checkout"
            element={
                <ProtectedRoute>
                    <Checkout />
                </ProtectedRoute>
            }
        />

        <Route
            path="/orders"
            element={
                <ProtectedRoute>
                    <Orders />
                </ProtectedRoute>
            }
        />

        <Route
            path="/profile"
            element={
                <ProtectedRoute>
                    <Profile />
                </ProtectedRoute>
            }
        />

        <Route
            path="/wishlist"
            element={
                <ProtectedRoute>
                    <Wishlist />
                </ProtectedRoute>
            }
        />

        <Route
            path="/admin"
            element={
                <AdminRoute>
                    <AdminDashboard />
                </AdminRoute>
            }
        />

        <Route
          path="/admin/products"
          element={
              <AdminRoute>
                  <ManageProducts />
              </AdminRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
              <AdminRoute>
                  <ManageOrders />
              </AdminRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
              <AdminRoute>
                  <AdminUserManagement />
              </AdminRoute>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;