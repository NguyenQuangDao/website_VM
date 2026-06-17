import { request } from "./apiClient";

export class RecruitmentService {
  /**
   * Fetches job opportunities list.
   */
  static async getJobs(): Promise<any[]> {
    const response = await request<any>("/api/v1/news/recruitment/get-all");
    return response.data?.content || [];
  }

  /**
   * Uploads candidate's CV file to the storage server.
   */
  static async uploadCV(file: File): Promise<any> {
    const fileFormData = new FormData();
    fileFormData.append("file", file);

    return request<any>("/api/v1/news/recruitment/upload", {
      method: "POST",
      body: fileFormData,
    });
  }

  /**
   * Submits candidate details and CV link to apply.
   */
  static async submitApplication(payload: any): Promise<any> {
    return request<any>("/api/v1/news/recruitment/submit", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }
}
