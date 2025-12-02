export interface Post {
  id: number;
  author: string;
  avatar: string;
  time: string;
  content: string;
  image?: string;
  category: string;
  subcategory: string;
  likes: number;
  comments: number;
  liked?: boolean;
  bookmarked?: boolean;
  relevanceScore?: number;
}

export interface UserProfile {
  name: string;
  interests: string[];
  engagementCount: number;
}

export type TabType = "home" | "profile" | "search" | "notifications";
