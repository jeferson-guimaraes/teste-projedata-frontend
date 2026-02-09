import type { Product } from "../types/Product";
import type { ProductRawMaterialRequestDTO } from "../types/ProductRawMaterial";
import { api } from "./api";

export function getProducts() {
    return api<Product[]>('/products');
}

export function getProductById(id: number) {
    return api<Product>(`/products/${id}`)
}

export function createProduct(data: { name: string, price: number }) {
    return api<Product>('/products', {
        method: 'POST',
        body: JSON.stringify(data)
    })
}

export function updateProduct(id: number, data: { name: string, price: number }) {
    return api<Product>(`/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
}

export function deleteProduct(id: number) {
    return api<void>(`/products/${id}`, {
        method: 'DELETE'
    });
}

export function addRawMaterialToProduct(
  productId: number,
  data: ProductRawMaterialRequestDTO
) {
  return api<Product>(`/products/${productId}/raw-materials`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export function removeRawMaterialFromProduct(
  productId: number,
  rawMaterialId: number
) {
  return api<Product>(`/products/${productId}/raw-materials/${rawMaterialId}`, {
    method: 'DELETE',
  });
}