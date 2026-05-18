import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { trendingTags } from '../data/mockData';
import './Explore.css';

export default function Explore() {
  const { posts } = useApp();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const sorted = [...posts].sort((a, b) => b.likedBy.length - a.likedBy.length);
  const visible = activeTag
    ? sorted.filter(p => p.hashtags.some(h => h.toLowerCase() === activeTag.toLowerCase()))
    : sorted;

  return (
    <div className="explore-page">
      <Navbar />
      <main className="explore-main">

        {/* Page title */}
        <div className="explore-header">
          <h1 className="explore-title">Explore</h1>
          {activeTag && (
            <button className="explore-clear" onClick={() => setActiveTag(null)}>
              ✕ Clear filter
            </button>
          )}
        </div>

        {/* Trending hashtag chips */}
        <div className="explore-chips">
          <button
            className={`explore-chip ${!activeTag ? 'active' : ''}`}
            onClick={() => setActiveTag(null)}
          >
            All
          </button>
          {trendingTags.map(item => (
            <button
              key={item.tag}
              className={`explore-chip ${activeTag === item.tag ? 'active' : ''}`}
              onClick={() => setActiveTag(prev => prev === item.tag ? null : item.tag)}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
              {item.tag}
              <span className="explore-chip-count">{item.posts}</span>
            </button>
          ))}
        </div>

        {/* Active filter indicator */}
        {activeTag && (
          <p className="explore-filter-label">
            Showing posts tagged <strong>{activeTag}</strong> — {visible.length} post{visible.length !== 1 ? 's' : ''}
          </p>
        )}

        {/* Posts grid */}
        {visible.length === 0 ? (
          <div className="explore-empty">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <p>No posts found for <strong>{activeTag}</strong></p>
          </div>
        ) : (
          <div className="explore-grid">
            {visible.map((post, idx) => {
              /* Every 7th item (0-indexed: 0, 7, 14…) spans 2 columns + 2 rows */
              const isFeatured = idx % 7 === 0;
              return (
                <Link
                  key={post.id}
                  to={`/post/${post.id}`}
                  className={`explore-item ${isFeatured ? 'explore-item--featured' : ''}`}
                >
                  {post.mediaType === 'video' ? (
                    <video src={post.imageUrl} className="explore-media" muted />
                  ) : (
                    <img src={post.imageUrl} alt="" className="explore-media" loading="lazy" />
                  )}
                  {post.mediaType === 'video' && (
                    <div className="explore-video-badge">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                        <polygon points="5 3 19 12 5 21 5 3"/>
                      </svg>
                    </div>
                  )}
                  <div className="explore-overlay">
                    <span className="explore-stat">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                      {post.likedBy.length}
                    </span>
                    <span className="explore-stat">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                      </svg>
                      {post.commentsCount}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
