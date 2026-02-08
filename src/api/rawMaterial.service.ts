import type { RawMaterial } from '../types/RawMaterial';
import { api } from './api';

export function getRawMaterials() {
  return api<RawMaterial[]>('/raw-materials');
}

export function createRawMaterial(data: {
  name: string;
  stockQuantity: number;
}) {
  return api<RawMaterial>('/raw-materials', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
