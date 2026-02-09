import type { ProductRawMaterial } from "./ProductRawMaterial";

export interface Product {
    id: number;
    name: string;
    price: number;
    rawMaterials: ProductRawMaterial[];
}