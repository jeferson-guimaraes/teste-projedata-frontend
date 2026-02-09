import type { ProductRawMaterial } from "../../types/ProductRawMaterial";

export default function LinkedRawMaterialsList({
  rawMaterials,
}: {
  rawMaterials: ProductRawMaterial[];
}) {
  return (
    <ul className="mt-4 space-y-2">
      {rawMaterials.map((rm) => (
        <li
          key={rm.rawMaterialId}
          className="flex justify-between border p-2 rounded"
        >
          <span>{rm.rawMaterialName}</span>
          <span className="font-medium">
            {rm.requiredQuantity}
          </span>
        </li>
      ))}
    </ul>
  );
}
