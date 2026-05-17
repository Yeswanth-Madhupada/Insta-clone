import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { currentUser, allUsers, feedPosts } from '../data/mockData';
import { Post } from '../types';
import './Profile.css';

export default function Profile() {
  const { username } = useParams<{ username?: string }>();
  const navigate = useNavigate();

  const viewedUser = username
    ? allUsers.find(u => u.username === username) ?? currentUser
    : currentUser;
  const isOwn = viewedUser.id === currentUser.id;

  /* Follow state */
  const [isFollowing, setIsFollowing] = useState(viewedUser.isFollowing);
  const [followers, setFollowers]     = useState(viewedUser.followersCount);

  /* Editable profile info */
  const [profileInfo, setProfileInfo] = useState({
    fullName: viewedUser.fullName,
    bio:      viewedUser.bio,
    website:  viewedUser.website ?? '',
    username: viewedUser.username,
  });

  /* Edit profile modal */
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({ ...profileInfo });
  const [editErrors, setEditErrors] = useState<{ fullName?: string }>({});

  const openEdit = () => { setEditForm({ ...profileInfo }); setEditErrors({}); setEditOpen(true); };

  const handleEditSave = () => {
    if (!editForm.fullName.trim()) {
      setEditErrors({ fullName: 'Full name is required' });
      return;
    }
    setProfileInfo({ ...editForm, fullName: editForm.fullName.trim(), bio: editForm.bio.trim(), website: editForm.website.trim() });
    setEditOpen(false);
  };

  /* Posts */
  const userPosts: Post[] = feedPosts.filter(p => p.user.id === viewedUser.id);
  const [posts, setPosts] = useState<Post[]>(userPosts);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const handleFollow = () => {
    setIsFollowing(f => { setFollowers(n => f ? n - 1 : n + 1); return !f; });
  };

  const confirmDelete = () => {
    if (confirmId) { setPosts(prev => prev.filter(p => p.id !== confirmId)); setConfirmId(null); }
  };

  const [tab, setTab] = useState<'posts' | 'saved'>('posts');

  return (
    <div className="profile-page">
      <Navbar />

      <main className="profile-main">
        {/* ─── Header ─── */}
        <header className="profile-header">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar-ring">
              <img src={viewedUser.avatar} alt={profileInfo.username} className="profile-avatar" />
            </div>
            {isOwn && (
              <button className="profile-avatar-edit" aria-label="Change photo" onClick={openEdit}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            )}
          </div>

          <div className="profile-info">
            <div className="profile-name-row">
              <h1 className="profile-username">{profileInfo.username}</h1>

              {isOwn ? (
                <div className="profile-own-actions">
                  <button className="profile-btn profile-btn--secondary" onClick={openEdit}>Edit profile</button>
                  <button className="profile-btn profile-btn--icon" aria-label="Settings">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3"/>
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                    </svg>
                  </button>
                  <button
                    className="profile-btn profile-btn--icon profile-btn--logout"
                    aria-label="Log out"
                    onClick={() => navigate('/login')}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                      <polyline points="16 17 21 12 16 7"/>
                      <line x1="21" y1="12" x2="9" y2="12"/>
                    </svg>
                  </button>
                </div>
              ) : (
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
              <button className="profile-stat profile-stat-btn">
                <span className="profile-stat-num">{followers.toLocaleString()}</span>
                <span className="profile-stat-label">followers</span>
              </button>
              <button className="profile-stat profile-stat-btn">
                <span className="profile-stat-num">{viewedUser.followingCount.toLocaleString()}</span>
                <span className="profile-stat-label">following</span>
              </button>
            </div>

            <div className="profile-bio">
              <p className="profile-fullname">{profileInfo.fullName}</p>
              {profileInfo.bio && <p className="profile-bio-text">{profileInfo.bio}</p>}
              {profileInfo.website && (
                <a href={`https://${profileInfo.website}`} className="profile-website">
                  {profileInfo.website}
                </a>
              )}
            </div>
          </div>
        </header>

        {/* ─── Tabs ─── */}
        <div className="profile-tabs">
          <button className={`profile-tab ${tab === 'posts' ? 'active' : ''}`} onClick={() => setTab('posts')}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill={tab === 'posts' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
            </svg>
            Posts
          </button>
          <button className={`profile-tab ${tab === 'saved' ? 'active' : ''}`} onClick={() => setTab('saved')}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill={tab === 'saved' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
            Saved
          </button>
        </div>

        {/* ─── Posts grid ─── */}
        {tab === 'posts' && (
          posts.length > 0 ? (
            <div className="profile-grid">
              {posts.map(post => (
                <div key={post.id} className="grid-item">
                  <img src={post.imageUrl} alt="" className="grid-img" loading="lazy" />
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
              {isOwn && <p>Share photos and they'll appear on your profile.</p>}
            </div>
          )
        )}

        {tab === 'saved' && (
          <div className="profile-empty">
            <div className="profile-empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3>Save photos and videos</h3>
            <p>Save things from your feed that you want to revisit.</p>
          </div>
        )}
      </main>

      {/* ─── Edit Profile Modal ─── */}
      {editOpen && (
        <div className="modal-overlay" onClick={() => setEditOpen(false)}>
          <div className="modal-box edit-modal-box" onClick={e => e.stopPropagation()}>
            <div className="edit-modal-header">
              <h3 className="modal-title">Edit Profile</h3>
              <button className="edit-modal-close" onClick={() => setEditOpen(false)} aria-label="Close">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="edit-modal-avatar">
              <img src={viewedUser.avatar} alt="" className="edit-avatar-img" />
            </div>

            <div className="edit-fields">
              <div className="edit-field">
                <label className="edit-label">Full Name</label>
                <input
                  className={`edit-input ${editErrors.fullName ? 'edit-input--error' : ''}`}
                  value={editForm.fullName}
                  onChange={e => { setEditForm(f => ({ ...f, fullName: e.target.value })); setEditErrors({}); }}
                  placeholder="Full Name"
                />
                {editErrors.fullName && <span className="edit-error">{editErrors.fullName}</span>}
              </div>

              <div className="edit-field">
                <label className="edit-label">Username</label>
                <input
                  className="edit-input"
                  value={editForm.username}
                  onChange={e => setEditForm(f => ({ ...f, username: e.target.value }))}
                  placeholder="Username"
                />
              </div>

              <div className="edit-field">
                <label className="edit-label">Bio</label>
                <textarea
                  className="edit-textarea"
                  value={editForm.bio}
                  onChange={e => setEditForm(f => ({ ...f, bio: e.target.value }))}
                  placeholder="Write a short bio…"
                  rows={3}
                  maxLength={150}
                />
                <span className="edit-char-count">{editForm.bio.length}/150</span>
              </div>

              <div className="edit-field">
                <label className="edit-label">Website</label>
                <input
                  className="edit-input"
                  value={editForm.website}
                  onChange={e => setEditForm(f => ({ ...f, website: e.target.value }))}
                  placeholder="Website"
                />
              </div>
            </div>

            <div className="modal-actions" style={{ marginTop: '20px' }}>
              <button className="modal-btn modal-btn--cancel" onClick={() => setEditOpen(false)}>Cancel</button>
              <button className="modal-btn modal-btn--save" onClick={handleEditSave}>Save</button>
            </div>
          </div>
        </div>
      )}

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
