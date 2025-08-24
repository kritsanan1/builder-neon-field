/**
 * Shared code between client and server
 * API interfaces for the AI Social Media Management App
 */

// Social Media Platforms
export type SocialPlatform =
  | "instagram"
  | "twitter"
  | "facebook"
  | "linkedin"
  | "tiktok";

// Dashboard Types
export interface DashboardMetrics {
  totalPosts: number;
  totalEngagement: number;
  totalFollowers: number;
  monthlyGrowth: number;
  platformStats: PlatformStats[];
}

export interface PlatformStats {
  platform: SocialPlatform;
  followers: number;
  posts: number;
  engagement: number;
  growth: number;
}

// Post Types
export interface SocialPost {
  id: string;
  title: string;
  content: string;
  platforms: SocialPlatform[];
  status: "draft" | "scheduled" | "published" | "failed";
  scheduledFor?: string;
  publishedAt?: string;
  mediaUrls: string[];
  hashtags: string[];
  mentions: string[];
  metrics?: PostMetrics;
}

export interface PostMetrics {
  likes: number;
  comments: number;
  shares: number;
  views: number;
  clicks: number;
}

// Message Types
export interface SocialMessage {
  id: string;
  platform: SocialPlatform;
  sender: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  type: "dm" | "mention" | "comment_reply";
}

// Comment Types
export interface SocialComment {
  id: string;
  postId: string;
  platform: SocialPlatform;
  author: string;
  authorAvatar: string;
  content: string;
  timestamp: string;
  likes: number;
  replies: number;
  sentiment: "positive" | "negative" | "neutral";
  isReplied: boolean;
}

// Calendar Types
export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  platforms: SocialPlatform[];
  type: "post" | "story" | "reel" | "campaign";
  status: "scheduled" | "published" | "failed";
}

// API Response Types
export interface DemoResponse {
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Upload Types
export interface UploadRequest {
  content: string;
  platforms: SocialPlatform[];
  mediaFiles?: File[];
  scheduledFor?: string;
  hashtags: string[];
  mentions: string[];
}
