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
    // Try to parse error as JSON, fallback to text if that fails
    try {
      const error = await response.json() as ApiErrorDTO;
      throw new Error(error.message ?? 'Unexpected error');
    } catch {
      const errorText = await response.text();
      throw new Error(errorText || 'Unexpected error');
    }
  }

  // Handle responses with no content (like 204 No Content)
  if (response.status === 204) {
    return {} as T;
  }

  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json() as Promise<T>;
  }
  
  // For other non-JSON responses, return empty object
  return {} as T;
}