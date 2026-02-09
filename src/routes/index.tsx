import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProductList from "../pages/products";
import ProductForm from "../pages/products/create";
import ProductEdit from "../pages/products/edit";
import RawMaterialList from "../pages/raw-materials";
import { CreateRawMaterial } from "../pages/raw-materials/create";
import RawMaterialEdit from "../pages/raw-materials/edit";
import Layout from "../components/Layout";
import Suggestions from "../pages/production";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Navigate to="/products" replace />} />
                    <Route path="/products" element={<ProductList />} />
                    <Route path="/products/new" element={<ProductForm />} />
                    <Route path="/products/edit/:id" element={<ProductEdit />} />
                    <Route path="/raw-materials" element={<RawMaterialList />} />
                    <Route path="/raw-materials/new" element={<CreateRawMaterial />} />
                    <Route path="/raw-materials/edit/:id" element={<RawMaterialEdit />} />
                    <Route path="/productions" element={<Suggestions />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}