const BASE_URL = "http://localhost:8080";

export async function api<T>( url: string, options?: RequestInit ): Promise<T> {
    const response = await fetch(`${BASE_URL}${url}`, {
        headers: {
            'Content-Type': 'application/json',
            ...options?.headers
        },
        ...options,
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
    }

    return response.json();
}