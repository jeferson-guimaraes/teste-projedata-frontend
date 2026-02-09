import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRawMaterials, deleteRawMaterial } from '../../api/rawMaterial.service';
import type { RawMaterial } from '../../types/RawMaterial';
import ConfirmModal from '../../components/ConfirmModal';

export default function RawMaterialList() {
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([]);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    materialId: number | null;
    materialName: string;
  }>({
    isOpen: false,
    materialId: null,
    materialName: ''
  });

  useEffect(() => {
    getRawMaterials().then(setRawMaterials);
  }, []);

  const handleDelete = (id: number) => {
    const material = rawMaterials.find(m => m.id === id);
    if (!material) return;

    setConfirmModal({
      isOpen: true,
      materialId: id,
      materialName: material.name
    });
  };

  const confirmDelete = async () => {
    if (!confirmModal.materialId) return;

    setDeleteLoading(confirmModal.materialId);
    try {
      await deleteRawMaterial(confirmModal.materialId);
      setRawMaterials(rawMaterials.filter(m => m.id !== confirmModal.materialId));
      closeConfirmModal();
    } catch (error: any) {
      console.error('Error deleting raw material:', error);
      // Don't show alert for JSON parsing errors when deletion was successful
      if (!error.message.includes('Unexpected end of JSON input')) {
        alert('Failed to delete raw material: ' + (error.message || 'Unknown error'));
      }
    } finally {
      setDeleteLoading(null);
    }
  };

  const closeConfirmModal = () => {
    setConfirmModal({
      isOpen: false,
      materialId: null,
      materialName: ''
    });
  };

  return (
    <div className="min-h-full p-4">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Raw Materials List</h1>
          <Link to="/raw-materials/new" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
            New Raw Material
          </Link>
        </div>
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-indigo-500 text-left text-xs font-semibold text-gray-100 uppercase tracking-wider w-[45%]">
                  Name
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-indigo-500 text-left text-xs font-semibold text-gray-100 uppercase tracking-wider w-[45%]">
                  Stock
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-indigo-500 text-left text-xs font-semibold text-gray-100 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {rawMaterials.length > 0 ?
                rawMaterials.map((material) => (
                  <tr key={material.id} className="hover:bg-gray-100">
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">{material.name}</p>
                    </td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">{material.stockQuantity}</p>
                    </td>
                    <td className="flex gap-2 px-5 py-5 border-b border-gray-200 bg-white text-sm">
                      <Link to={`/raw-materials/edit/${material.id}`} className="text-white bg-yellow-600 py-2 px-4 rounded hover:bg-yellow-700">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(material.id)}
                        disabled={deleteLoading === material.id}
                        className="text-white bg-red-600 py-2 px-4 rounded hover:bg-red-700 hover:cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {deleteLoading === material.id ? 'Deleting...' : 'Delete'}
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

        <ConfirmModal
          isOpen={confirmModal.isOpen}
          onClose={closeConfirmModal}
          onConfirm={confirmDelete}
          title="Delete Raw Material"
          message={`Are you sure you want to delete the raw material "${confirmModal.materialName}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          type="danger"
        />
      </div>
    </div>
  );
}
