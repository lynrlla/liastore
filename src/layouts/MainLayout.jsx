
import { NavLink, Outlet } from "react-router-dom";
import {
  Heart,
  Home,
  ShoppingBag,
  PlusCircle,
} from "lucide-react";

const MainLayout = () => {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <h2>
            <Heart size={30} fill="#A9C9F5" color="#A9C9F5" />
            LiaStore
          </h2>
          <p>by Lia Nurlaila</p>
          <span>Beauty & Fashion Collection</span>
        </div>

        <nav className="navigation">
          <NavLink to="/" end>
            <Home size={19} />
            Beranda
          </NavLink>

          <NavLink to="/produk">
            <ShoppingBag size={19} />
            Katalog Produk
          </NavLink>

          <NavLink to="/wishlist">
            <Heart size={19} />
            Wishlist
          </NavLink>

          <NavLink to="/kelola-produk">
            <PlusCircle size={19} />
            Kelola Produk
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <p>Made with care</p>
          <span>LiaStore by Lia Nurlaila</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h3>Welcome to LiaStore!</h3>
            <p>Discover your style and beauty.</p>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
