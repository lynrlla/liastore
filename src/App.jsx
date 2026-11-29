
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import { WishlistProvider } from "./context/WishlistContext";
import { ProductProvider } from "./context/ProductContext";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Wishlist from "./pages/Wishlist";
import ManageProducts from "./pages/ManageProducts";

function App() {
  return (
    <ProductProvider>
      <WishlistProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="produk" element={<Products />} />
              <Route path="produk/:id" element={<ProductDetail />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="kelola-produk" element={<ManageProducts />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </WishlistProvider>
    </ProductProvider>
  );
}

export default App;
