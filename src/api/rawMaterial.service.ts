import type { RawMaterial, RawMaterialRequestDTO } from '../types/RawMaterial';
import { api } from './api';

export function getRawMaterials() {
  return api<RawMaterial[]>('/raw-materials');
}

export function createRawMaterial(data: RawMaterialRequestDTO) {
  return api<RawMaterial>('/raw-materials', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
