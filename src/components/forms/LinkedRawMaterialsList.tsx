import type { ProductRawMaterial } from "../../types/ProductRawMaterial";

export default function LinkedRawMaterialsList({
  rawMaterials,
  onRemove,
  editable = false,
}: {
  rawMaterials: ProductRawMaterial[];
  onRemove?: (rawMaterialId: number) => void;
  editable?: boolean;
}) {
  return (
    <ul className="mt-4 space-y-2">
      {rawMaterials.map((rm) => (
        <li
          key={rm.rawMaterialId}
          className="flex justify-between items-center border border-gray-500 p-2 rounded"
        >
          <div className="flex-1">
            <span className="font-medium">{rm.rawMaterialName}</span>
            <span className="ml-4 text-gray-600">
              Quantity: {rm.requiredQuantity}
            </span>
          </div>
          {editable && onRemove && (
            <button
              onClick={() => onRemove(rm.rawMaterialId)}
              className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
            >
              Remove
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
