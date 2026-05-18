export type PostPrivacy = 'everyone' | 'followers' | 'only_me';

export interface User {
  id: string;
  username: string;
  fullName: string;
  avatar: string;
  bio: string;
  website?: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  isFollowing: boolean;
}

export interface Post {
  id: string;
  user: User;
  imageUrl: string;
  mediaType?: 'image' | 'video';
  caption: string;
  hashtags: string[];
  likedBy: string[];
  commentsCount: number;
  createdAt: string;
  privacy?: PostPrivacy;
}

export interface Story {
  id: string;
  user: User;
  seen: boolean;
}
