import { cookies } from 'next/headers';

/**
 * 服务端通用 API 请求封装
 * @param endpoint 后端 API 路径，例如 '/listen/favorites'
 * @param options 配置：method, body, params
 */
export async function serverApi<T>(
  endpoint: string,
  options?: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: any; // POST/PUT/DELETE 请求体
    params?: Record<string, string | number>; // GET 请求参数
  }
): Promise<T> {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.getAll().map(c => `${c.name}=${c.value}`).join('; ');

  const API_BASE = process.env.API_BASE_URL || 'http://localhost:3000';

  let url = `${API_BASE}${endpoint}`;

  // GET 请求拼 query
  if ((options?.method === 'GET' || !options?.method) && options?.params) {
    const queryString = new URLSearchParams(
      Object.entries(options.params).map(([k, v]) => [k, String(v)])
    ).toString();
    url += `?${queryString}`;
  }

  const res = await fetch(url, {
    method: options?.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      'cookie': cookieHeader, // SSR 带 cookie
    },
    body:
      options?.method && options.method !== 'GET' && options.body
        ? JSON.stringify(options.body)
        : undefined,
  });

  if (!res.ok) {
    throw new Error(`Server API request failed: ${res.status} ${res.statusText}`);
  }

  const data: T = await res.json();
  return data;
}
