import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRawMaterialById, updateRawMaterial } from "../../api/rawMaterial.service";
import type { RawMaterialRequestDTO } from "../../types/RawMaterial";

export default function RawMaterialEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [typeMessage, setTypeMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getRawMaterialById(Number(id))
        .then((material) => {
          setName(material.name);
          setStockQuantity(material.stockQuantity.toString());
          setLoading(false);
        })
        .catch((error) => {
          console.error('Error loading raw material:', error);
          setMessage(`Failed to load raw material: ${error.message}`);
          setTypeMessage("error");
          setLoading(false);
        });
    }
  }, [id]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const stockAsNumber = parseInt(stockQuantity, 10);

    if (isNaN(stockAsNumber)) {
      setMessage("Invalid stock quantity");
      setTypeMessage("error");
      hiddenMessage();
      return;
    }

    try {
      const data: RawMaterialRequestDTO = { name, stockQuantity: stockAsNumber };
      await updateRawMaterial(Number(id), data);
      setMessage("Raw material updated successfully!");
      setTypeMessage("success");
      hiddenMessage();
      setTimeout(() => {
        navigate("/raw-materials");
      }, 2000);
    } catch (error: any) {
      console.error('Error updating raw material:', error);
      setMessage(`Failed to update raw material: ${error.message}`);
      setTypeMessage("error");
      hiddenMessage();
    }
  };

  const hiddenMessage = () => {
    setTimeout(() => {
      setMessage("");
    }, 1500);
  };

  if (loading) {
    return (
      <div className="p-4">
        <div className="container mx-auto">
          <div className="text-center py-8">
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="container mx-auto">
        <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-6">Edit Raw Material</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                placeholder="Raw Material Name"
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="stock" className="block text-sm font-medium text-gray-700">
                Quantity in Stock
              </label>
              <input
                placeholder="1"
                type="number"
                id="stock"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
                required
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate("/raw-materials")}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Update Raw Material
              </button>
            </div>
          </form>
          {message && (
            <div className={`mt-5 px-3 py-2 ${typeMessage === "success" ? "bg-green-500/70 text-green-700" : "bg-red-500/70 text-red-700"} rounded`}>
              <p className="text-center">{message}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}