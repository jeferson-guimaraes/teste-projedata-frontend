import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "../pages/products";
import ProductForm from "../pages/products/create";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<ProductList />} />
                <Route path="/product/new" element={<ProductForm />} />
            </Routes>
        </BrowserRouter>
    )
}