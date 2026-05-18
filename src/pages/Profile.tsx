import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { currentUser, allUsers, feedPosts } from '../data/mockData';
import { Post } from '../types';
import './Profile.css';

export default function Profile() {
  const { username } = useParams<{ username?: string }>();
  const navigate = useNavigate();
  const { profileInfo } = useApp();

  const viewedUser = username
    ? allUsers.find(u => u.username === username) ?? currentUser
    : currentUser;
  const isOwn = viewedUser.id === currentUser.id;

  /* Follow state for non-own profiles */
  const [isFollowing, setIsFollowing]   = useState(viewedUser.isFollowing);
  const [followersCount, setFollowersCount] = useState(viewedUser.followersCount);

  /* Posts */
  const [posts, setPosts] = useState<Post[]>(feedPosts.filter(p => p.user.id === viewedUser.id));
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const handleFollow = () => {
    setIsFollowing(f => { setFollowersCount(n => f ? n - 1 : n + 1); return !f; });
  };

  const confirmDelete = () => {
    if (confirmId) { setPosts(prev => prev.filter(p => p.id !== confirmId)); setConfirmId(null); }
  };

  /* Display info: own profile reads from shared context; others from mock data */
  const displayInfo = isOwn
    ? profileInfo
    : { username: viewedUser.username, fullName: viewedUser.fullName, bio: viewedUser.bio ?? '', website: viewedUser.website ?? '' };

  const profileBase = `/profile/${viewedUser.username}`;

  return (
    <div className="profile-page">
      <Navbar />

      <main className="profile-main">
        {/* ─── Header ─── */}
        <header className="profile-header">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar-ring">
              <img src={viewedUser.avatar} alt={displayInfo.username} className="profile-avatar" />
            </div>
          </div>

          <div className="profile-info">
            <div className="profile-name-row">
              <h1 className="profile-username">{displayInfo.username}</h1>

              {!isOwn && (
                <div className="profile-other-actions">
                  <button
                    className={`profile-btn ${isFollowing ? 'profile-btn--secondary' : 'profile-btn--primary'}`}
                    onClick={handleFollow}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                  <button className="profile-btn profile-btn--secondary">Message</button>
                </div>
              )}
            </div>

            <div className="profile-stats">
              <div className="profile-stat">
                <span className="profile-stat-num">{posts.length || viewedUser.postsCount}</span>
                <span className="profile-stat-label">posts</span>
              </div>
              <button className="profile-stat profile-stat-btn" onClick={() => navigate(`${profileBase}/followers`)}>
                <span className="profile-stat-num">{followersCount.toLocaleString()}</span>
                <span className="profile-stat-label">followers</span>
              </button>
              <button className="profile-stat profile-stat-btn" onClick={() => navigate(`${profileBase}/following`)}>
                <span className="profile-stat-num">{viewedUser.followingCount.toLocaleString()}</span>
                <span className="profile-stat-label">following</span>
              </button>
            </div>

            <div className="profile-bio">
              <p className="profile-fullname">{displayInfo.fullName}</p>
              {displayInfo.bio && <p className="profile-bio-text">{displayInfo.bio}</p>}
              {displayInfo.website && (
                <a href={`https://${displayInfo.website}`} className="profile-website" target="_blank" rel="noreferrer">
                  {displayInfo.website}
                </a>
              )}
            </div>
          </div>
        </header>

        {/* ─── Tabs ─── */}
        <div className="profile-tabs">
          <div className="profile-tab active">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
            </svg>
            Posts
          </div>
        </div>

        {/* ─── Posts grid ─── */}
        {posts.length > 0 ? (
          <div className="profile-grid">
            {posts.map(post => (
              <div key={post.id} className="grid-item" onClick={() => navigate(`/post/${post.id}`)}>
                {post.mediaType === 'video' ? (
                  <video src={post.imageUrl} className="grid-img" muted />
                ) : (
                  <img src={post.imageUrl} alt="" className="grid-img" loading="lazy" />
                )}
                <div className="grid-overlay">
                  <span className="grid-stat">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                    {post.likedBy.length}
                  </span>
                  <span className="grid-stat">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                    {post.commentsCount}
                  </span>
                  {isOwn && (
                    <button className="grid-delete-btn" onClick={() => setConfirmId(post.id)} aria-label="Delete post">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14H6L5 6"/>
                        <path d="M10 11v6M14 11v6"/>
                        <path d="M9 6V4h6v2"/>
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="profile-empty">
            <div className="profile-empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
            <h3>No posts yet</h3>
            {isOwn && <p>Share photos and videos — they'll appear on your profile.</p>}
          </div>
        )}
      </main>

      {/* Delete confirmation modal */}
      {confirmId && (
        <div className="modal-overlay" onClick={() => setConfirmId(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3 className="modal-title">Delete post?</h3>
            <p className="modal-body">This action is permanent and cannot be undone.</p>
            <div className="modal-actions">
              <button className="modal-btn modal-btn--cancel" onClick={() => setConfirmId(null)}>Cancel</button>
              <button className="modal-btn modal-btn--danger" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
