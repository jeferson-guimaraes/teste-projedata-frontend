import type { Product } from '../types/Product';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  return (
    <div className="space-y-6">
      {/* Product Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Information</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <span className="block text-sm font-medium text-gray-500">Name</span>
            <p className="mt-1 text-lg text-gray-900">{product.name}</p>
          </div>
          <div>
            <span className="block text-sm font-medium text-gray-500">Price</span>
            <p className="mt-1 text-lg text-gray-900">${product.price.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Raw Materials Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Raw Materials</h3>
        {product.rawMaterials.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Raw Material
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Required Quantity
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {product.rawMaterials.map((rawMaterial: any) => (
                  <tr key={rawMaterial.rawMaterialId}>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {rawMaterial.rawMaterialName}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {rawMaterial.requiredQuantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 italic">No raw materials linked to this product</p>
        )}
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-sm font-medium text-blue-600">Total Raw Materials</div>
          <div className="text-2xl font-bold text-blue-900">
            {product.rawMaterials.length}
          </div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="text-sm font-medium text-yellow-600">Total Required Quantity</div>
          <div className="text-2xl font-bold text-yellow-900">
            {product.rawMaterials.reduce((sum: number, rm: any) => sum + rm.requiredQuantity, 0)}
          </div>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-sm font-medium text-green-600">Product Value</div>
          <div className="text-2xl font-bold text-green-900">
            ${product.price.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}