const BASE_URL = process.env.NEXT_PUBLIC_EBILA_API_URL || "https://test.ebila.ai";

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  // Ensure path starts with slash
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${BASE_URL}${cleanPath}`;

  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const config: RequestInit = {
    ...options,
    headers,
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    throw new Error(`API Request failed: ${response.statusText} (${response.status})`);
  }

  return response.json() as Promise<T>;
}
