import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRawMaterials } from '../../api/rawMaterial.service';
import type { RawMaterial } from '../../types/RawMaterial';

export default function RawMaterialList() {
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([]);

  useEffect(() => {
    getRawMaterials().then(setRawMaterials);
  }, []);

  const handleDelete = (id: number) => {
    console.log('Deletar matéria-prima com id:', id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Lista de Matérias-Primas</h1>
          <Link to="/raw-materials/new" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
            Nova Matéria-Prima
          </Link>
        </div>
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[45%]">
                  Nome
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[45%]">
                  Estoque
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Ações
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
                      <Link to={`/raw-material/edit/${material.id}`} className="text-white bg-yellow-600 py-2 px-4 rounded hover:bg-yellow-700">
                        Editar
                      </Link>
                      <button onClick={() => handleDelete(material.id)} className="text-white bg-red-600 py-2 px-4 rounded hover:bg-red-700">
                        Deletar
                      </button>
                    </td>
                  </tr>
                )) :
                <tr>
                  <td colSpan={3} className="px-5 py-5 border-b text-gray-500 border-gray-200 bg-white text-sm text-center">
                    Nenhum dado encontrado
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
