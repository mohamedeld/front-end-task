export const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });

  if (!res.ok) {
    throw new Error(
      `API ${init?.method ?? "GET"} ${path} → ${res.status} ${res.statusText}`,
    );
  }

  const text = await res.text();
  return text ? (JSON.parse(text) as T) : ({} as T);
}
