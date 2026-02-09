export interface RawMaterial {
    id: number;
    name: string;
    stockQuantity: number;
}

export interface RawMaterialRequestDTO {
    name: string;
    stockQuantity: number;
}