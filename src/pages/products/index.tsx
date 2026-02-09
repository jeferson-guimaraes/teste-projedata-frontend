import { Link } from "react-router-dom";
import type { Product } from "../../types/Product";
import { useEffect, useState } from "react";
import { getProducts, getProductById, deleteProduct } from "../../api/product.service";
import Modal from "../../components/Modal";
import ProductDetail from "../../components/ProductDetail";
import ConfirmModal from "../../components/ConfirmModal";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    productId: number | null;
    productName: string;
  }>({
    isOpen: false,
    productId: null,
    productName: ''
  });

  useEffect(() => {
    getProducts().then(setProducts);
  }, [])

  const handleDelete = (id: number) => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    setConfirmModal({
      isOpen: true,
      productId: id,
      productName: product.name
    });
  };

  const confirmDelete = async () => {
    if (!confirmModal.productId) return;

    setDeleteLoading(confirmModal.productId);
    try {
      await deleteProduct(confirmModal.productId);
      setProducts(products.filter(p => p.id !== confirmModal.productId));
      closeConfirmModal();
    } catch (error: any) {
      console.error('Error deleting product:', error);
      // Don't show alert for JSON parsing errors when deletion was successful
      if (!error.message.includes('Unexpected end of JSON input')) {
        alert('Failed to delete product: ' + (error.message || 'Unknown error'));
      }
    } finally {
      setDeleteLoading(null);
    }
  };

  const closeConfirmModal = () => {
    setConfirmModal({
      isOpen: false,
      productId: null,
      productName: ''
    });
  };

  const handleViewProduct = async (id: number) => {
    setLoading(true);
    try {
      const product = await getProductById(id);
      setSelectedProduct(product);
      setIsModalOpen(true);
    } catch (error: any) {
      console.error('Error loading product details:', error);
      alert('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-full p-4">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Products List</h1>
          <div className="flex gap-4">
            <Link to="/products/new" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
              New Product
            </Link>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-indigo-500 text-left text-xs font-semibold text-gray-100 uppercase tracking-wider w-[45%]">
                  Name
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-indigo-500 text-left text-xs font-semibold text-gray-100 uppercase tracking-wider w-[45%]">
                  Price
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-indigo-500 text-left text-xs font-semibold text-gray-100 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ?
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-100">
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">{product.name}</p>
                    </td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">${product.price.toFixed(2)}</p>
                    </td>
                    <td className="flex gap-2 px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <button
                        onClick={() => handleViewProduct(product.id)}
                        disabled={loading}
                        className="text-white bg-yellow-600 py-2 px-4 rounded hover:bg-yellow-700 disabled:bg-gray-400 hover:cursor-pointer"
                      >
                        View
                      </button>
                      <Link to={`/products/edit/${product.id}`} className="text-white bg-sky-600 py-2 px-4 rounded hover:bg-sky-700">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        disabled={deleteLoading === product.id}
                        className="text-white bg-red-600 py-2 px-4 rounded hover:bg-red-700 hover:cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {deleteLoading === product.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                )) :
                <tr>
                  <td colSpan={3} className="px-5 py-5 border-b text-gray-500 border-gray-200 bg-white text-sm text-center">
                    No data found
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        {/* Modal for Product Details */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title="Product Details"
        >
          {selectedProduct && (
            <ProductDetail product={selectedProduct} />
          )}
        </Modal>

        <ConfirmModal
          isOpen={confirmModal.isOpen}
          onClose={closeConfirmModal}
          onConfirm={confirmDelete}
          title="Delete Product"
          message={`Are you sure you want to delete the product "${confirmModal.productName}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          type="danger"
        />
      </div>
    </div>
  )
}