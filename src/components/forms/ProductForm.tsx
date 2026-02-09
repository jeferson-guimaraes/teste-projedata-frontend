import { useState } from "react";
import { addRawMaterialToProduct, createProduct } from "../../api/product.service";
import AddRawMaterialForm from "./AddRawMaterialForm";
import LinkedRawMaterialsList from "./LinkedRawMaterialsList";
import type { Product } from "../../types/Product";

export default function ProductForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [product, setProduct] = useState<Product | null>(null);
  const [message, setMessage] = useState("");
  const [typeMessage, setTypeMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const createdProduct = await createProduct({
        name,
        price: Number(price),
      });

      setProduct(createdProduct);
      cleanForm();
      setMessage("Produto criado com sucesso!");
      setTypeMessage("success");
      hiddenMessage();
    } catch (error: any) {
      cleanForm();
      setMessage(error.message);
      setTypeMessage("error");
      hiddenMessage();
    }
  };

  const cleanForm = () => {
    setName("");
    setPrice("");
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

    const updatedProduct = await addRawMaterialToProduct(product.id, {
      rawMaterialId,
      quantity,
    });

    setProduct(updatedProduct);
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Cadastrar Produto</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nome</label>
          <input
            placeholder="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          />
        </div>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Preço</label>
          <input
            placeholder="Preço"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          />
        </div>

        <button className="w-full bg-indigo-600 text-white py-2 rounded">
          Cadastrar produto
        </button>
      </form>

      {message && (
        <div className={`mt-5 px-3 py-2 ${typeMessage === "success" ? "bg-green-500/70 text-green-700" : "bg-red-500 text-red-700"} rounded`}>
          <p className="text-center">{message}</p>
        </div>
      )}

      {product && (
        <div className="mt-8 border-t border-gray-300 pt-6">
          <h2 className="text-lg font-semibold mb-4">
            Vincular matérias-primas
          </h2>

          <AddRawMaterialForm onAdd={handleAddRawMaterial} />

          <LinkedRawMaterialsList rawMaterials={product.rawMaterials} />
        </div>
      )}
    </div>
  );
}