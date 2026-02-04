import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { CartProvider } from "./context/cart/CartProvider";
import ProductPage from "./pages/ProductPage";
import MyCart from "./pages/MyCart";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route index element={<Home />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/mycart" element={<MyCart />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
