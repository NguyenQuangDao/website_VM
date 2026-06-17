import { request } from "./apiClient";

export interface NewsPostResponse {
  success: boolean;
  data: {
    content: any[];
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
  };
  message?: string | null;
  errorCode?: string;
}

export class NewsService {
  /**
   * Fetches published news articles list.
   */
  static async getNews(params: { status?: string; size?: number } = {}): Promise<any[]> {
    const searchParams = new URLSearchParams();
    if (params.status) searchParams.append("status", params.status);
    if (params.size) searchParams.append("size", String(params.size));

    const queryString = searchParams.toString();
    const path = `/api/v1/news${queryString ? `?${queryString}` : ""}`;

    const response = await request<NewsPostResponse>(path, {
      next: { revalidate: 60 }
    } as any);

    return response.data?.content || [];
  }

  /**
   * Fetches schedule of events by range and category filters.
   */
  static async getEvents(params: {
    fromDate: string;
    toDate: string;
    category?: string;
    status?: string;
    title?: string;
  }): Promise<any[]> {
    const searchParams = new URLSearchParams();
    searchParams.append("fromDate", params.fromDate);
    searchParams.append("toDate", params.toDate);
    if (params.category) searchParams.append("category", params.category);
    if (params.status) searchParams.append("status", params.status);
    if (params.title) searchParams.append("title", params.title);

    const queryString = searchParams.toString();
    const path = `/api/v1/news/events${queryString ? `?${queryString}` : ""}`;

    const response = await request<any>(path);
    return response.data?.content || [];
  }
}
