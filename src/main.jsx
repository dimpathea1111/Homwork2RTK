import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { store } from "./store.js";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router";
import ProductDetail from "./page/product/productDetail.jsx";
// import Login from "./pages/auth/Login.jsx";
import Login from "./page/auth/Login.jsx";

// import RootLayout from "./components/layouts/root-layout.jsx";
import RootLayout from "./component/layout/root-layout.jsx";

// import Register from "./pages/auth/Register.jsx";
import Register from "./page/auth/Resgister.jsx";
import Register2 from "./page/auth/Register2.jsx";
import ProductForm2 from "./page/product/productFormURL.jsx";
import Products from "./page/product/product.jsx";
import ProductEditForm from "./page/product/UpdateProduct.jsx";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route path="/" element={<App />} />
            <Route path="/products" element={<Products />} />
            <Route path="/add-product" element={<ProductForm2 />} />
            <Route path="/edit/:id" element={<ProductEditForm />} />

            <Route path="/products/:id" element={<ProductDetail />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register2 />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
