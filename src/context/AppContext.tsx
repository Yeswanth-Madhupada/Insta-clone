import { createContext, useContext, useState, ReactNode } from 'react';
import { Post } from '../types';
import { feedPosts, allUsers, currentUser as mockUser } from '../data/mockData';

export interface ProfileInfo {
  username: string;
  fullName: string;
  bio: string;
  website: string;
}

interface AppCtxType {
  posts: Post[];
  addPost: (p: Post) => void;
  deletePost: (id: string) => void;
  following: Set<string>;
  toggleFollow: (id: string) => void;
  isFollowingUser: (id: string) => boolean;
  isCreateOpen: boolean;
  openCreate: () => void;
  closeCreate: () => void;
  profileInfo: ProfileInfo;
  updateProfile: (info: ProfileInfo) => void;
}

const AppCtx = createContext<AppCtxType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(feedPosts);
  const [following, setFollowing] = useState<Set<string>>(
    new Set(allUsers.filter(u => u.isFollowing).map(u => u.id))
  );
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [profileInfo, setProfileInfo] = useState<ProfileInfo>({
    username: mockUser.username,
    fullName: mockUser.fullName,
    bio:      mockUser.bio ?? '',
    website:  mockUser.website ?? '',
  });

  const addPost    = (p: Post) => setPosts(prev => [p, ...prev]);
  const deletePost = (id: string) => setPosts(prev => prev.filter(p => p.id !== id));

  const toggleFollow = (id: string) => setFollowing(prev => {
    const next = new Set(Array.from(prev));
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  return (
    <AppCtx.Provider value={{
      posts, addPost, deletePost,
      following, toggleFollow,
      isFollowingUser: (id) => following.has(id),
      isCreateOpen,
      openCreate:  () => setIsCreateOpen(true),
      closeCreate: () => setIsCreateOpen(false),
      profileInfo,
      updateProfile: setProfileInfo,
    }}>
      {children}
    </AppCtx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
