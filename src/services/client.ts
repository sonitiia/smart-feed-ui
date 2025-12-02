const API_URL = "http://localhost:3001";

export class ApiClient {
  private sessionId: string | null = null;

  async init(name = "Софія Тимечко") {
    const response = await fetch(`${API_URL}/api/auth/init`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    const data = await response.json();
    this.sessionId = data.sessionId;
    localStorage.setItem("smartfeed-session", data.sessionId);
    return data;
  }

  loadSession() {
    const saved = localStorage.getItem("smartfeed-session");
    if (saved) {
      this.sessionId = saved;
      return true;
    }
    return false;
  }

  getSessionId() {
    return this.sessionId;
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    if (!this.sessionId) await this.init();

    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...(this.sessionId ? { "x-session-id": this.sessionId } : {}),
      ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      console.warn("Session expired, reinitializing...");
      localStorage.removeItem("smartfeed-session");
      await this.init();
      throw new Error("SESSION_EXPIRED");
    }

    return response.json();
  }
}

export const apiClient = new ApiClient();
