import type { ApiClient } from "./client";

export class EngagementService {
  private api: ApiClient;

  constructor(api: ApiClient) {
    this.api = api;
  }

  async track(
    category: string,
    subcategory: string,
    action: "like" | "bookmark" | "comment"
  ): Promise<{ success: boolean; engagementCount: number }> {
    return await this.api.request("/api/engagement/track", {
      method: "POST",
      body: JSON.stringify({ category, subcategory, action }),
    });
  }
}
