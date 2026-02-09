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

export function getRawMaterialById(id: number) {
  return api<RawMaterial>(`/raw-materials/${id}`);
}

export function updateRawMaterial(id: number, data: RawMaterialRequestDTO) {
  return api<RawMaterial>(`/raw-materials/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export function deleteRawMaterial(id: number) {
  return api<void>(`/raw-materials/${id}`, {
    method: 'DELETE',
  });
}
