export type ProductRawMaterial = {
  rawMaterialId: number;
  rawMaterialName: string;
  requiredQuantity: number;
};

export interface LinkRawMaterialRequest {
  rawMaterialId: number;
  quantity: number;
}