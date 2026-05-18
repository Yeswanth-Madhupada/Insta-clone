import { User, Post, Story } from '../types';

/* ─── Current logged-in user ─── */
export const currentUser: User = {
  id: 'me',
  username: 'yeswanth_dev',
  fullName: 'Yeswanth M',
  avatar: 'https://i.pravatar.cc/150?img=11',
  bio: 'Developer & Coffee Enthusiast ☕ | Building things one commit at a time',
  website: 'github.com/yeswanth',
  postsCount: 12,
  followersCount: 234,
  followingCount: 187,
  isFollowing: false,
};

/* ─── Other users ─── */
export const allUsers: User[] = [
  {
    id: 'u1',
    username: 'alice_wonder',
    fullName: 'Alice Johnson',
    avatar: 'https://i.pravatar.cc/150?img=1',
    bio: 'Photographer & Traveler 📸 | Capturing the world one frame at a time',
    website: 'alice.photography',
    postsCount: 48,
    followersCount: 3240,
    followingCount: 412,
    isFollowing: true,
  },
  {
    id: 'u2',
    username: 'bob_shoots',
    fullName: 'Bob Smith',
    avatar: 'https://i.pravatar.cc/150?img=3',
    bio: 'Street photography | Urban explorer 🌆',
    postsCount: 31,
    followersCount: 1820,
    followingCount: 290,
    isFollowing: true,
  },
  {
    id: 'u3',
    username: 'carol_designs',
    fullName: 'Carol White',
    avatar: 'https://i.pravatar.cc/150?img=5',
    bio: 'UI/UX Designer 🎨 | Making pixels pretty',
    website: 'caroldesigns.co',
    postsCount: 67,
    followersCount: 5100,
    followingCount: 340,
    isFollowing: true,
  },
  {
    id: 'u4',
    username: 'dave_travels',
    fullName: 'Dave Brown',
    avatar: 'https://i.pravatar.cc/150?img=7',
    bio: '✈️ 42 countries and counting | Travel blogger',
    postsCount: 124,
    followersCount: 12400,
    followingCount: 580,
    isFollowing: true,
  },
  {
    id: 'u5',
    username: 'emma_creates',
    fullName: 'Emma Davis',
    avatar: 'https://i.pravatar.cc/150?img=9',
    bio: 'Digital artist & Illustrator 🖌️',
    postsCount: 89,
    followersCount: 7800,
    followingCount: 310,
    isFollowing: false,
  },
  {
    id: 'u6',
    username: 'liam_fitness',
    fullName: 'Liam Chen',
    avatar: 'https://i.pravatar.cc/150?img=13',
    bio: 'Fitness coach 💪 | Eat. Train. Sleep. Repeat.',
    postsCount: 203,
    followersCount: 18900,
    followingCount: 150,
    isFollowing: false,
  },
];

/* ─── Feed posts (from followed users) ─── */
export const feedPosts: Post[] = [
  {
    id: 'p1',
    user: allUsers[0],
    imageUrl: 'https://picsum.photos/seed/igpost1/614/614',
    caption: 'Golden hour never disappoints 🌅 Caught this perfect moment at Blue Ridge Mountains. Sometimes you just have to stop and breathe it all in.',
    hashtags: ['#sunset', '#mountains', '#travel', '#photography', '#goldenHour'],
    likedBy: ['me', 'u2', 'u3', 'u4'],
    commentsCount: 24,
    createdAt: '2 hours ago',
  },
  {
    id: 'p2',
    user: allUsers[1],
    imageUrl: 'https://picsum.photos/seed/igpost2/614/614',
    caption: 'The city never sleeps. Neither do I when I have my camera 📷 Every corner tells a story.',
    hashtags: ['#streetphotography', '#urban', '#nightlife', '#city'],
    likedBy: ['u1', 'u3'],
    commentsCount: 11,
    createdAt: '4 hours ago',
  },
  {
    id: 'p3',
    user: allUsers[2],
    imageUrl: 'https://picsum.photos/seed/igpost3/614/614',
    caption: 'New design system just dropped! 🎨 Spent weeks perfecting the colour palette and spacing tokens. Sometimes the details are everything.',
    hashtags: ['#uxdesign', '#designsystem', '#ui', '#figma', '#productdesign'],
    likedBy: ['me', 'u1', 'u2', 'u4', 'u5'],
    commentsCount: 38,
    createdAt: '7 hours ago',
  },
  {
    id: 'p4',
    user: allUsers[3],
    imageUrl: 'https://picsum.photos/seed/igpost4/614/614',
    caption: 'Santorini — where every wall is a postcard 🏛️ This tiny island has stolen a piece of my heart forever.',
    hashtags: ['#santorini', '#greece', '#travel', '#wanderlust', '#europe'],
    likedBy: ['me', 'u1', 'u2', 'u3', 'u5'],
    commentsCount: 61,
    createdAt: '10 hours ago',
  },
  {
    id: 'p5',
    user: allUsers[0],
    imageUrl: 'https://picsum.photos/seed/igpost5/614/614',
    caption: 'Forest bathing — the Japanese art of shinrin-yoku 🌲 Just you and the trees. Pure therapy.',
    hashtags: ['#forest', '#nature', '#mindfulness', '#shinrinyoku'],
    likedBy: ['u2', 'u3'],
    commentsCount: 17,
    createdAt: '1 day ago',
  },
  {
    id: 'p6',
    user: allUsers[2],
    imageUrl: 'https://picsum.photos/seed/igpost6/614/614',
    caption: 'Mornings with coffee and Figma ☕ Nothing beats a clean workspace and fresh ideas.',
    hashtags: ['#morningroutine', '#designer', '#coffee', '#workspace'],
    likedBy: ['me', 'u4'],
    commentsCount: 9,
    createdAt: '1 day ago',
  },
  /* Current user's own posts (for profile page) */
  {
    id: 'p7',
    user: currentUser,
    imageUrl: 'https://picsum.photos/seed/igpost7/614/614',
    caption: 'When the code finally compiles after 3 hours of debugging 🎉',
    hashtags: ['#developer', '#coding', '#javascript', '#react'],
    likedBy: ['u1', 'u3', 'u5'],
    commentsCount: 15,
    createdAt: '2 days ago',
  },
  {
    id: 'p8',
    user: currentUser,
    imageUrl: 'https://picsum.photos/seed/igpost8/614/614',
    caption: 'Late night coding session powered by caffeine ☕💻',
    hashtags: ['#nightcoding', '#developer', '#coffee'],
    likedBy: ['u1', 'u2'],
    commentsCount: 7,
    createdAt: '3 days ago',
  },
];

/* ─── Stories ─── */
export const stories: Story[] = [
  { id: 's1', user: allUsers[0], seen: false },
  { id: 's2', user: allUsers[1], seen: false },
  { id: 's3', user: allUsers[2], seen: true  },
  { id: 's4', user: allUsers[3], seen: false },
  { id: 's5', user: allUsers[4], seen: true  },
];

/* ─── Suggested users (not yet following) ─── */
export const suggestedUsers: User[] = allUsers.filter(u => !u.isFollowing);

/* ─── Trending hashtags ─── */
export const trendingTags = [
  { tag: '#photography',       posts: '48.2M' },
  { tag: '#travel',            posts: '32.1M' },
  { tag: '#sunset',            posts: '27.9M' },
  { tag: '#uxdesign',          posts: '15.4M' },
  { tag: '#streetphotography', posts: '9.8M'  },
  { tag: '#coffee',            posts: '7.3M'  },
];

/* ─── Initial mock comments per post ─── */
export const postComments: Record<string, Array<{ id: string; username: string; avatar: string; text: string }>> = {
  p1: [
    { id: 'mc11', username: 'bob_shoots',    avatar: 'https://i.pravatar.cc/150?img=3',  text: 'Stunning golden hour! 🌅' },
    { id: 'mc12', username: 'carol_designs', avatar: 'https://i.pravatar.cc/150?img=5',  text: 'This made my day ❤️' },
  ],
  p2: [
    { id: 'mc21', username: 'alice_wonder',  avatar: 'https://i.pravatar.cc/150?img=1',  text: 'Love the street photography vibe!' },
  ],
  p3: [
    { id: 'mc31', username: 'dave_travels',  avatar: 'https://i.pravatar.cc/150?img=7',  text: 'The color system looks incredible! 🎨' },
    { id: 'mc32', username: 'bob_shoots',    avatar: 'https://i.pravatar.cc/150?img=3',  text: 'Attention to detail is everything 👌' },
  ],
  p4: [
    { id: 'mc41', username: 'emma_creates',  avatar: 'https://i.pravatar.cc/150?img=9',  text: 'Santorini is on my bucket list!! 🏛️' },
    { id: 'mc42', username: 'carol_designs', avatar: 'https://i.pravatar.cc/150?img=5',  text: 'Absolutely breathtaking ✨' },
  ],
  p5: [
    { id: 'mc51', username: 'liam_fitness',  avatar: 'https://i.pravatar.cc/150?img=13', text: 'Nature is the best therapy 🌲' },
  ],
  p6: [
    { id: 'mc61', username: 'alice_wonder',  avatar: 'https://i.pravatar.cc/150?img=1',  text: 'That workspace is goals ✨☕' },
  ],
};
