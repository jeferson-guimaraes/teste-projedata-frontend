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
        className="border p-2 rounded w-full"
        onChange={(e) => setRawMaterialId(Number(e.target.value))}
      >
        <option value="">Selecione</option>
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
        className="border p-2 rounded w-24"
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