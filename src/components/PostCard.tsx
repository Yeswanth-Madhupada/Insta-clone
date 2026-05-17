import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types';
import { currentUser } from '../data/mockData';
import './PostCard.css';

interface Props {
  post: Post;
  onDelete?: (id: string) => void;
}

interface Comment {
  id: string;
  username: string;
  avatar: string;
  text: string;
}

export default function PostCard({ post, onDelete }: Props) {
  const [liked, setLiked]           = useState(post.likedBy.includes(currentUser.id));
  const [likesCount, setLikesCount] = useState(post.likedBy.length);
  const [bookmarked, setBookmarked] = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [heartAnim, setHeartAnim]   = useState(false);
  const [comments, setComments]     = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const isOwn = post.user.id === currentUser.id;
  const menuRef = useRef<HTMLDivElement>(null);
  const totalComments = post.commentsCount + comments.length;

  const handleLike = () => {
    setLiked(prev => {
      setLikesCount(c => prev ? c - 1 : c + 1);
      return !prev;
    });
    if (!liked) {
      setHeartAnim(true);
      setTimeout(() => setHeartAnim(false), 600);
    }
  };

  const handleDelete = () => { setMenuOpen(false); setConfirmDelete(true); };
  const confirmDel   = () => { setConfirmDelete(false); onDelete?.(post.id); };

  const handlePostComment = () => {
    if (!commentText.trim()) return;
    setComments(prev => [...prev, {
      id: Date.now().toString(),
      username: currentUser.username,
      avatar: currentUser.avatar,
      text: commentText.trim(),
    }]);
    setCommentText('');
    setShowComments(true);
  };

  return (
    <article className="post-card">
      {/* Header */}
      <div className="post-header">
        <Link to={`/profile/${post.user.username}`} className="post-user-link">
          <div className="post-avatar-ring">
            <img src={post.user.avatar} alt={post.user.username} className="post-avatar" />
          </div>
          <div>
            <span className="post-username">{post.user.username}</span>
            <span className="post-time">{post.createdAt}</span>
          </div>
        </Link>

        <div className="post-header-right">
          {!isOwn && <button className="follow-inline-btn">Follow</button>}
          <div className="post-menu-wrap" ref={menuRef}>
            <button className="post-menu-btn" onClick={() => setMenuOpen(o => !o)} aria-label="More options">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="5"  cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            </button>
            {menuOpen && (
              <div className="post-dropdown">
                {isOwn && (
                  <button className="post-dropdown-item danger" onClick={handleDelete}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
                    </svg>
                    Delete post
                  </button>
                )}
                <button className="post-dropdown-item" onClick={() => setMenuOpen(false)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                  </svg>
                  Share
                </button>
                <button className="post-dropdown-item" onClick={() => setMenuOpen(false)}>Report</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="post-image-wrap" onDoubleClick={handleLike}>
        <img src={post.imageUrl} alt="post" className="post-image" loading="lazy" />
        {heartAnim && (
          <div className="heart-burst" aria-hidden="true">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="#fff">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="post-actions">
        <div className="post-actions-left">
          <button
            className={`post-action-btn like-btn ${liked ? 'liked' : ''} ${heartAnim ? 'animate' : ''}`}
            onClick={handleLike} aria-label={liked ? 'Unlike' : 'Like'}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill={liked ? '#ed4956' : 'none'} stroke={liked ? '#ed4956' : 'currentColor'} strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button className="post-action-btn" aria-label="Comment" onClick={() => setShowComments(s => !s)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
          <button className="post-action-btn" aria-label="Share">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
        <button
          className={`post-action-btn bookmark-btn ${bookmarked ? 'bookmarked' : ''}`}
          onClick={() => setBookmarked(b => !b)} aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill={bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="post-body">
        {likesCount > 0 && (
          <p className="post-likes">{likesCount.toLocaleString()} {likesCount === 1 ? 'like' : 'likes'}</p>
        )}

        <p className="post-caption">
          <Link to={`/profile/${post.user.username}`} className="caption-username">{post.user.username}</Link>
          {' '}{post.caption}{' '}
          <span className="post-hashtags">{post.hashtags.join(' ')}</span>
        </p>

        {totalComments > 0 && (
          <button className="view-comments-btn" onClick={() => setShowComments(s => !s)}>
            {showComments ? 'Hide comments' : `View all ${totalComments} comments`}
          </button>
        )}

        {showComments && comments.length > 0 && (
          <div className="comments-list">
            {comments.map(c => (
              <div key={c.id} className="comment-item">
                <img src={c.avatar} alt={c.username} className="comment-item-avatar" />
                <div className="comment-item-body">
                  <span className="comment-item-username">{c.username}</span>{' '}
                  <span className="comment-item-text">{c.text}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add comment */}
        <div className="add-comment">
          <img src={currentUser.avatar} alt="" className="comment-avatar" />
          <input
            type="text"
            placeholder="Add a comment…"
            className="comment-input"
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handlePostComment(); }}
          />
          {commentText.trim() && (
            <button className="comment-post-btn" onClick={handlePostComment}>Post</button>
          )}
        </div>
      </div>

      {/* Delete modal */}
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3 className="modal-title">Delete post?</h3>
            <p className="modal-body">This action is permanent and cannot be undone.</p>
            <div className="modal-actions">
              <button className="modal-btn modal-btn--cancel" onClick={() => setConfirmDelete(false)}>Cancel</button>
              <button className="modal-btn modal-btn--danger" onClick={confirmDel}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
