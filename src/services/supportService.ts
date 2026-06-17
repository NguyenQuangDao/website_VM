import { request } from "./apiClient";

export class SupportService {
  /**
   * Submits support/contact request or event registration.
   */
  static async submitSupport(payload: any): Promise<any> {
    return request<any>("/api/v1/notification/support", {
      method: "POST",
      headers: {
        "api-key": "ba6723wqbafg09a87fgmnv9d08rupyou",
      },
      body: JSON.stringify(payload),
    });
  }
}
