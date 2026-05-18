import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import { useApp } from '../context/AppContext';
import { suggestedUsers, trendingTags, currentUser } from '../data/mockData';
import './Home.css';

export default function Home() {
  const { posts, deletePost, isFollowingUser, toggleFollow } = useApp();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const feedPosts = posts.filter(p => p.user.id !== currentUser.id);
  const visiblePosts = activeTag
    ? feedPosts.filter(p => p.hashtags.some(h => h.toLowerCase() === activeTag.toLowerCase()))
    : feedPosts;

  return (
    <div className="home-page">
      <Navbar />

      <main className="home-main">
        {/* ─── Center feed ─── */}
        <section className="home-feed">
          {activeTag && (
            <div className="feed-tag-filter">
              <span>Filtered by <strong>{activeTag}</strong></span>
              <button onClick={() => setActiveTag(null)} className="feed-tag-clear">✕ Clear</button>
            </div>
          )}

          {visiblePosts.map(post => (
            <PostCard key={post.id} post={post} onDelete={deletePost} />
          ))}

          {visiblePosts.length === 0 && (
            <div className="empty-feed">
              {activeTag
                ? <p>No posts tagged <strong>{activeTag}</strong>.</p>
                : <p>No posts yet. Follow some users to see their posts here.</p>
              }
            </div>
          )}
        </section>

        {/* ─── Right sidebar (desktop) ─── */}
        <aside className="home-sidebar">
          {/* Current user mini card */}
          <div className="sidebar-user">
            <Link to="/profile" className="sidebar-user-link">
              <div className="sidebar-avatar-ring">
                <img src={currentUser.avatar} alt={currentUser.username} className="sidebar-avatar" />
              </div>
              <div>
                <p className="sidebar-username">{currentUser.username}</p>
                <p className="sidebar-fullname">{currentUser.fullName}</p>
              </div>
            </Link>
            <Link to="/profile" className="sidebar-switch-btn">Profile</Link>
          </div>

          {/* Suggested for you */}
          <div className="sidebar-section">
            <div className="sidebar-section-header">
              <span className="sidebar-section-title">Suggested for you</span>
              <button className="sidebar-see-all">See all</button>
            </div>
            {suggestedUsers.map(user => (
              <div key={user.id} className="sidebar-suggestion">
                <Link to={`/profile/${user.username}`} className="sidebar-suggestion-user">
                  <img src={user.avatar} alt={user.username} className="sidebar-suggestion-avatar" />
                  <div>
                    <p className="sidebar-suggestion-username">{user.username}</p>
                    <p className="sidebar-suggestion-sub">Suggested for you</p>
                  </div>
                </Link>
                <button
                  className={`sidebar-follow-btn ${isFollowingUser(user.id) ? 'following' : ''}`}
                  onClick={() => toggleFollow(user.id)}
                >
                  {isFollowingUser(user.id) ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>

          {/* Trending hashtags */}
          <div className="sidebar-section">
            <div className="sidebar-section-header">
              <span className="sidebar-section-title">Trending</span>
              {activeTag && (
                <button className="sidebar-see-all" onClick={() => setActiveTag(null)}>Clear</button>
              )}
            </div>
            {trendingTags.map(item => (
              <button
                key={item.tag}
                className={`sidebar-trend sidebar-trend-btn ${activeTag === item.tag ? 'active' : ''}`}
                onClick={() => setActiveTag(prev => prev === item.tag ? null : item.tag)}
              >
                <div>
                  <p className="sidebar-trend-tag">{item.tag}</p>
                  <p className="sidebar-trend-count">{item.posts} posts</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                  <polyline points="17 6 23 6 23 12"/>
                </svg>
              </button>
            ))}
          </div>

          {/* Footer links */}
          <p className="sidebar-footer">
            {['About','Help','Privacy','Terms','Locations'].map((l, i) => (
              <React.Fragment key={l}>
                <a href="#!">{l}</a>
                {i < 4 && ' · '}
              </React.Fragment>
            ))}
            <br />© 2024 Instagram from Meta
          </p>
        </aside>
      </main>
    </div>
  );
}
