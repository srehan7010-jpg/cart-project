import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Nav } from "./Components/Navbar";
import ShopProducts from "./Components/ShopProducts";
import CartPage from "./Components/CartPage";
import CategoriesPage from "./Components/CategoriesPage";
import { Toast } from "./Components/Toast";

function App() {
  const [search, setSearch] = useState("");

  return (
    <div>
      <Nav search={search} setSearch={setSearch} />
      <Toast />

      <Routes>
        <Route path="/" element={<ShopProducts search={search} />} />
        <Route path="/shop" element={<ShopProducts search={search} />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/category/:categoryName" element={<ShopProducts search={search} />} />
        <Route path="/cart" element={<CartPage />} />
        <Route
          path="*"
          element={<h1 style={{ textAlign: "center", padding: "50px" }}>404 - Page Not Found 😕</h1>}
        />
      </Routes>
    </div>
  );
}

export default App;