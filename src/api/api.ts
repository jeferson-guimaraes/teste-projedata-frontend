import type { ApiErrorDTO } from '../types/ApiError';

const BASE_URL = "http://localhost:8080";

export async function api<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const error = await response.json() as ApiErrorDTO;
    throw new Error(error.message ?? 'Erro inesperado');
  }

  return response.json() as Promise<T>;
}