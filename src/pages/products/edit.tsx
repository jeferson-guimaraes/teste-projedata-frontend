import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, updateProduct, addRawMaterialToProduct, removeRawMaterialFromProduct } from "../../api/product.service";
import AddRawMaterialForm from "../../components/forms/AddRawMaterialForm";
import LinkedRawMaterialsList from "../../components/forms/LinkedRawMaterialsList";
import type { Product } from "../../types/Product";
import type { ProductRawMaterialRequestDTO } from "../../types/ProductRawMaterial";

export default function ProductEdit() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [product, setProduct] = useState<Product | null>(null);
    const [message, setMessage] = useState("");
    const [typeMessage, setTypeMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            getProductById(Number(id))
                .then((productData) => {
                    setName(productData.name);
                    setPrice(productData.price.toString());
                    setProduct(productData);
                    setLoading(false);
                })
                .catch((error) => {
                    setMessage(error.message);
                    setTypeMessage("error");
                    setLoading(false);
                });
        }
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await updateProduct(Number(id), {
                name,
                price: Number(price),
            });
            
            setMessage("Product updated successfully!");
            setTypeMessage("success");
            hiddenMessage();
            
            // Refresh product data
            const updatedProduct = await getProductById(Number(id));
            setProduct(updatedProduct);
        } catch (error: any) {
            setMessage(error.message);
            setTypeMessage("error");
            hiddenMessage();
        }
    };

    const hiddenMessage = () => {
        setTimeout(() => {
            setMessage("");
        }, 1500);
    };

    const handleAddRawMaterial = async (
        rawMaterialId: number,
        quantity: number
    ) => {
        if (!product) return;

        try {
            const data: ProductRawMaterialRequestDTO = { rawMaterialId, quantity };
            const updatedProduct = await addRawMaterialToProduct(product.id, data);
            setProduct(updatedProduct);
            setMessage("Raw material added successfully!");
            setTypeMessage("success");
            hiddenMessage();
        } catch (error: any) {
            setMessage(error.message);
            setTypeMessage("error");
            hiddenMessage();
        }
    };

    const handleRemoveRawMaterial = async (rawMaterialId: number) => {
        if (!product) return;

        try {
            const updatedProduct = await removeRawMaterialFromProduct(product.id, rawMaterialId);
            setProduct(updatedProduct);
            setMessage("Raw material removed successfully!");
            setTypeMessage("success");
            hiddenMessage();
        } catch (error: any) {
            setMessage(error.message);
            setTypeMessage("error");
            hiddenMessage();
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-100 p-4">
                <div className="container mx-auto">
                    <div className="text-center py-8">
                        <p className="text-gray-600">Loading...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4">
            <div className="container mx-auto">
                <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md">
                    <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                Name
                            </label>
                            <input
                                placeholder="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                                Price
                            </label>
                            <input
                                placeholder="Price"
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                required
                            />
                        </div>

                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => navigate("/products")}
                                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                Update Product
                            </button>
                        </div>
                    </form>

                    {message && (
                        <div className={`mt-5 px-3 py-2 ${typeMessage === "success" ? "bg-green-500/70 text-green-700" : "bg-red-500 text-red-700"} rounded`}>
                            <p className="text-center">{message}</p>
                        </div>
                    )}

                    {product && (
                        <div className="mt-8 border-t border-gray-300 pt-6">
                            <h2 className="text-lg font-semibold mb-4">
                                Manage Raw Materials
                            </h2>

                            <div className="mb-6">
                                <h3 className="text-md font-medium mb-2">Add Raw Material</h3>
                                <AddRawMaterialForm onAdd={handleAddRawMaterial} />
                            </div>

                            <div className="mt-8 border-t border-gray-300 pt-6">
                                <h3 className="text-md font-medium mb-2">Current Raw Materials</h3>
                                {product.rawMaterials.length > 0 ? (
                                    <LinkedRawMaterialsList 
                                        rawMaterials={product.rawMaterials} 
                                        onRemove={handleRemoveRawMaterial}
                                        editable={true}
                                    />
                                ) : (
                                    <p className="text-gray-500 italic">No raw materials linked to this product</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
