import type { Post } from "../types";
import type { ApiClient } from "./client";

export class PostService {
  private api: ApiClient;

  constructor(api: ApiClient) {
    this.api = api;
  }
  async getInitial(): Promise<Post[]> {
    const { posts } = await this.api.request<{ posts: Post[] }>(
      "/api/posts/initial"
    );
    return posts;
  }

  async getRecommended(
    viewedPostIds: number[] = [],
    count = 5
  ): Promise<Post[]> {
    const { posts } = await this.api.request<{ posts: Post[] }>(
      "/api/posts/recommended",
      {
        method: "POST",
        body: JSON.stringify({ viewedPostIds, count }),
      }
    );
    return posts;
  }

  async getAll(): Promise<Post[]> {
    const { posts } = await this.api.request<{ posts: Post[] }>(
      "/api/posts/all"
    );
    return posts;
  }

  async search(query: string, offset: number, limit: number): Promise<Post[]> {
    const { posts } = await this.api.request<{ posts: Post[] }>(
      `/api/posts/search?q=${encodeURIComponent(
        query
      )}&offset=${offset}&limit=${limit}`
    );
    return posts;
  }
}
