import type { ApiClient } from "./client";

export class UserService {
  private api: ApiClient;

  constructor(api: ApiClient) {
    this.api = api;
  }

  async getProfile(): Promise<{
    id: string;
    name: string;
    interests: string[];
    engagementCount: number;
  }> {
    return await this.api.request("/api/user/profile");
  }

  async getStats(): Promise<{
    totalEngagements: number;
    categoryStats: Record<string, number>;
    subcategoryStats: Record<string, number>;
    recentEngagements: unknown[];
  }> {
    return await this.api.request("/api/user/stats");
  }
}
