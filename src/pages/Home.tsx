import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import { feedPosts as initialPosts, suggestedUsers, trendingTags, currentUser, allUsers } from '../data/mockData';
import './Home.css';

export default function Home() {
  const [posts, setPosts]       = useState(initialPosts.filter(p => p.user.id !== currentUser.id));
  const [following, setFollowing] = useState<Set<string>>(
    new Set(allUsers.filter(u => u.isFollowing).map(u => u.id))
  );

  const handleDelete = (id: string) => setPosts(prev => prev.filter(p => p.id !== id));

  const toggleFollow = (userId: string) => {
    setFollowing(prev => {
      const next = new Set(prev);
      next.has(userId) ? next.delete(userId) : next.add(userId);
      return next;
    });
  };

  return (
    <div className="home-page">
      <Navbar />

      <main className="home-main">
        {/* ─── Center feed ─── */}
        <section className="home-feed">
          {/* Posts */}
          {posts.map(post => (
            <PostCard key={post.id} post={post} onDelete={handleDelete} />
          ))}

          {posts.length === 0 && (
            <div className="empty-feed">
              <p>No posts yet. Follow some users to see their posts here.</p>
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
                  className={`sidebar-follow-btn ${following.has(user.id) ? 'following' : ''}`}
                  onClick={() => toggleFollow(user.id)}
                >
                  {following.has(user.id) ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>

          {/* Trending hashtags (US08) */}
          <div className="sidebar-section">
            <div className="sidebar-section-header">
              <span className="sidebar-section-title">Trending</span>
            </div>
            {trendingTags.map(item => (
              <div key={item.tag} className="sidebar-trend">
                <div>
                  <p className="sidebar-trend-tag">{item.tag}</p>
                  <p className="sidebar-trend-count">{item.posts} posts</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                  <polyline points="17 6 23 6 23 12"/>
                </svg>
              </div>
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
