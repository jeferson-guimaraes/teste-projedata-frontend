import { useEffect, useState } from 'react';
import { getRawMaterials } from '../../api/rawMaterial.service';
import type { RawMaterial } from '../../types/RawMaterial';

export default function AddRawMaterialForm({
  onAdd,
}: {
  onAdd: (rawMaterialId: number, quantity: number) => void;
}) {
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([]);
  const [rawMaterialId, setRawMaterialId] = useState<number>();
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    getRawMaterials().then(setRawMaterials);
  }, []);

  return (
    <div className="flex gap-2 mb-4">
      <select
        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        onChange={(e) => setRawMaterialId(Number(e.target.value))}
      >
        <option value="">Select</option>
        {rawMaterials.map((materials) => (
          <option key={materials.id} value={materials.id}>
            {materials.name}
          </option>
        ))}
      </select>

      <input
        type="number"
        min={1}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
      />

      <button
        type="button"
        onClick={() => onAdd(rawMaterialId!, quantity)}
        className="bg-emerald-600 text-white px-4 rounded"
      >
        +
      </button>
    </div>
  );
}