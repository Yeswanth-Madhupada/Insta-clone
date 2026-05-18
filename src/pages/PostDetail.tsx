import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { currentUser, postComments, feedPosts } from '../data/mockData';
import { Post } from '../types';
import './PostDetail.css';

interface Comment { id: string; username: string; avatar: string; text: string; }

const PRIVACY_ICONS: Record<string, string> = { followers: '👥', only_me: '🔒' };

/* ── Inner component (all hooks here, no early returns before hooks) ── */
function PostDetailContent({ post }: { post: Post }) {
  const navigate = useNavigate();
  const { isFollowingUser, toggleFollow, deletePost } = useApp();

  const isOwn = post.user.id === currentUser.id;

  const [liked, setLiked]             = useState(post.likedBy.includes(currentUser.id));
  const [likesCount, setLikesCount]   = useState(post.likedBy.length);
  const [heartAnim, setHeartAnim]     = useState(false);
  const [comments, setComments]       = useState<Comment[]>(() => postComments[post.id] ?? []);
  const [commentText, setCommentText] = useState('');
  const [menuOpen, setMenuOpen]       = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleLike = () => {
    setLiked(prev => { setLikesCount(c => prev ? c - 1 : c + 1); return !prev; });
    if (!liked) { setHeartAnim(true); setTimeout(() => setHeartAnim(false), 500); }
  };

  const handlePostComment = () => {
    if (!commentText.trim()) return;
    setComments(prev => [...prev, {
      id: Date.now().toString(),
      username: currentUser.username,
      avatar: currentUser.avatar,
      text: commentText.trim(),
    }]);
    setCommentText('');
  };

  const handleDelete = () => {
    deletePost(post.id);
    navigate('/home');
  };

  return (
    <div className="pd-page">
      <Navbar />
      <main className="pd-main">

        {/* Back button */}
        <button className="pd-back" onClick={() => navigate(-1)} aria-label="Go back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back
        </button>

        <div className="pd-container">

          {/* ── Left: media ── */}
          <div className="pd-media-panel" onDoubleClick={handleLike}>
            {post.mediaType === 'video' ? (
              <video src={post.imageUrl} className="pd-media" controls />
            ) : (
              <img src={post.imageUrl} alt="post" className="pd-media" />
            )}
            {heartAnim && (
              <div className="pd-heart-burst" aria-hidden="true">
                <svg width="90" height="90" viewBox="0 0 24 24" fill="#fff">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
            )}
          </div>

          {/* ── Right: info panel ── */}
          <div className="pd-info-panel">

            {/* User header */}
            <div className="pd-header">
              <Link to={`/profile/${post.user.username}`} className="pd-user-link">
                <div className="pd-avatar-ring">
                  <img src={post.user.avatar} alt={post.user.username} className="pd-avatar" />
                </div>
                <div>
                  <span className="pd-username">{post.user.username}</span>
                  <span className="pd-time">
                    {post.createdAt}
                    {post.privacy && post.privacy !== 'everyone' && (
                      <span> {PRIVACY_ICONS[post.privacy]}</span>
                    )}
                  </span>
                </div>
              </Link>
              <div className="pd-header-right">
                {!isOwn && (
                  <button
                    className={`pd-follow-btn ${isFollowingUser(post.user.id) ? 'following' : ''}`}
                    onClick={() => toggleFollow(post.user.id)}
                  >
                    {isFollowingUser(post.user.id) ? 'Following' : 'Follow'}
                  </button>
                )}
                <div className="pd-menu-wrap">
                  <button className="pd-menu-btn" onClick={() => setMenuOpen(o => !o)} aria-label="More">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>
                    </svg>
                  </button>
                  {menuOpen && (
                    <div className="pd-dropdown">
                      {isOwn && (
                        <button className="pd-dropdown-item pd-dropdown-item--danger"
                          onClick={() => { setMenuOpen(false); setConfirmDelete(true); }}>
                          Delete post
                        </button>
                      )}
                      <button className="pd-dropdown-item" onClick={() => setMenuOpen(false)}>Share</button>
                      <button className="pd-dropdown-item" onClick={() => setMenuOpen(false)}>Report</button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Caption */}
            <div className="pd-caption-section">
              <div className="pd-caption-row">
                <img src={post.user.avatar} alt="" className="pd-caption-avatar" />
                <p className="pd-caption">
                  <Link to={`/profile/${post.user.username}`} className="pd-caption-username">{post.user.username}</Link>
                  {' '}{post.caption}
                </p>
              </div>
              {post.hashtags.length > 0 && (
                <p className="pd-hashtags">{post.hashtags.join(' ')}</p>
              )}
            </div>

            {/* Comments list */}
            <div className="pd-comments">
              {comments.length === 0 ? (
                <p className="pd-no-comments">No comments yet. Be the first!</p>
              ) : (
                comments.map(c => (
                  <div key={c.id} className="pd-comment-item">
                    <img src={c.avatar} alt={c.username} className="pd-comment-avatar" />
                    <div className="pd-comment-body">
                      <span className="pd-comment-username">{c.username}</span>
                      {' '}
                      <span className="pd-comment-text">{c.text}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Action bar + likes + add comment */}
            <div className="pd-footer">
              <div className="pd-actions">
                <button
                  className={`pd-action-btn ${liked ? 'liked' : ''} ${heartAnim ? 'animate' : ''}`}
                  onClick={handleLike} aria-label={liked ? 'Unlike' : 'Like'}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24"
                    fill={liked ? '#ed4956' : 'none'}
                    stroke={liked ? '#ed4956' : 'currentColor'}
                    strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>
                <button className="pd-action-btn" aria-label="Comment">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                </button>
                <button className="pd-action-btn" aria-label="Share">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>

              {likesCount > 0 && (
                <p className="pd-likes">{likesCount.toLocaleString()} {likesCount === 1 ? 'like' : 'likes'}</p>
              )}

              <div className="pd-add-comment">
                <img src={currentUser.avatar} alt="" className="pd-add-avatar" />
                <input
                  type="text"
                  className="pd-add-input"
                  placeholder="Add a comment…"
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') handlePostComment(); }}
                />
                {commentText.trim() && (
                  <button className="pd-post-btn" onClick={handlePostComment}>Post</button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Delete confirm modal */}
      {confirmDelete && (
        <div className="pd-modal-overlay" onClick={() => setConfirmDelete(false)}>
          <div className="pd-modal-box" onClick={e => e.stopPropagation()}>
            <h3 className="pd-modal-title">Delete post?</h3>
            <p className="pd-modal-body">This action is permanent and cannot be undone.</p>
            <div className="pd-modal-actions">
              <button className="pd-modal-btn pd-modal-btn--cancel" onClick={() => setConfirmDelete(false)}>Cancel</button>
              <button className="pd-modal-btn pd-modal-btn--danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Route wrapper ── */
export default function PostDetail() {
  const { postId } = useParams<{ postId: string }>();
  const navigate = useNavigate();
  const { posts } = useApp();

  const post = posts.find(p => p.id === postId)
    ?? feedPosts.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="pd-page">
        <Navbar />
        <div className="pd-not-found">
          <p>Post not found.</p>
          <button className="pd-back" onClick={() => navigate(-1)}>← Go back</button>
        </div>
      </div>
    );
  }

  return <PostDetailContent post={post} />;
}
