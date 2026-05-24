/**
 * API 客户端基类
 * 统一封装所有对 FastAPI 后端的 HTTP 请求
 */

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  /**
   * 发起 GET 请求
   * @param endpoint - API 端点路径
   * @returns 解析后的响应数据
   */
  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  /**
   * 发起 POST 请求
   * @param endpoint - API 端点路径
   * @param data - 请求体数据
   * @returns 解析后的响应数据
   */
  async post<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * 通用请求方法
   * @param path - 请求路径
   * @param options - Fetch 选项
   * @returns 解析后的响应数据
   */
  private async request<T>(path: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: response.statusText }));
      throw new Error(error.detail || `请求失败: ${response.status}`);
    }

    return response.json();
  }
}

export const apiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://119.91.5.67:8010'
);

export { ApiClient };
