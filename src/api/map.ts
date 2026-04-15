export async function fetchJson<T = any>(url: string): Promise<T> {
  const response = await fetch(url);
  return response.json();
}
