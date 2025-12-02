import type { ApiClient } from "./client";

export interface InitResponse {
  sessionId: string;
  user: {
    id: string;
    name: string;
    interests: string[];
  };
}

export class AuthService {
  private api: ApiClient;

  constructor(api: ApiClient) {
    this.api = api;
  }

  async init(name?: string): Promise<InitResponse> {
    return await this.api.init(name);
  }

  loadSession(): boolean {
    return this.api.loadSession();
  }

  getSessionId(): string | null {
    return this.api.getSessionId();
  }
}
