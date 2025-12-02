import { AuthService } from "./AuthService";
import { apiClient } from "./client";
import { EngagementService } from "./EngagementService";
import { PostService } from "./PostService";
import { UserService } from "./UserService";

export const authService = new AuthService(apiClient);
export const userService = new UserService(apiClient);
export const engagementService = new EngagementService(apiClient);
export const postService = new PostService(apiClient);
