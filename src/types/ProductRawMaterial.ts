export type ProductRawMaterial = {
  rawMaterialId: number;
  rawMaterialName: string;
  requiredQuantity: number;
};

export interface ProductRawMaterialRequestDTO {
  rawMaterialId: number;
  quantity: number;
}

export interface UpdateProductRawMaterialQuantityRequestDTO {
  quantity: number;
}