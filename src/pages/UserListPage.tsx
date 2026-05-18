import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { currentUser, allUsers } from '../data/mockData';
import { User } from '../types';
import './UserListPage.css';

interface Props {
  type: 'followers' | 'following';
}

export default function UserListPage({ type }: Props) {
  const { username } = useParams<{ username?: string }>();
  const navigate = useNavigate();
  const { isFollowingUser, toggleFollow } = useApp();
  const [search, setSearch] = useState('');

  const viewedUser = username
    ? allUsers.find(u => u.username === username) ?? currentUser
    : currentUser;

  const followersList: User[] = allUsers.filter(u => u.isFollowing);
  const followingList: User[] = allUsers.filter(u => isFollowingUser(u.id));

  const sourceList = type === 'followers' ? followersList : followingList;

  const filtered = search.trim()
    ? sourceList.filter(u =>
        u.username.toLowerCase().includes(search.toLowerCase()) ||
        u.fullName.toLowerCase().includes(search.toLowerCase())
      )
    : sourceList;

  const base = `/profile/${viewedUser.username}`;

  return (
    <div className="ulp-page">
      <Navbar />
      <main className="ulp-main">
        <div className="ulp-container">

          {/* Back + title */}
          <div className="ulp-top">
            <button className="ulp-back" onClick={() => navigate(-1)} aria-label="Back">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <h2 className="ulp-username">{viewedUser.username}</h2>
          </div>

          {/* Tabs */}
          <div className="ulp-tabs">
            <Link
              to={`${base}/followers`}
              className={`ulp-tab ${type === 'followers' ? 'active' : ''}`}
            >
              Followers
              <span className="ulp-tab-count">{followersList.length}</span>
            </Link>
            <Link
              to={`${base}/following`}
              className={`ulp-tab ${type === 'following' ? 'active' : ''}`}
            >
              Following
              <span className="ulp-tab-count">{followingList.length}</span>
            </Link>
          </div>

          {/* Search */}
          <div className="ulp-search-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              className="ulp-search"
              placeholder={`Search ${type === 'followers' ? 'followers' : 'following'}…`}
              value={search}
              onChange={e => setSearch(e.target.value)}
              autoFocus
            />
            {search && (
              <button className="ulp-search-clear" onClick={() => setSearch('')}>×</button>
            )}
          </div>

          {/* User list */}
          <div className="ulp-list">
            {filtered.length === 0 && (
              <div className="ulp-empty">
                {search ? `No results for "${search}"` : `No ${type} yet.`}
              </div>
            )}
            {filtered.map(user => (
              <div key={user.id} className="ulp-item">
                <Link to={`/profile/${user.username}`} className="ulp-user-info">
                  <img src={user.avatar} alt={user.username} className="ulp-avatar" />
                  <div>
                    <p className="ulp-uname">{user.username}</p>
                    <p className="ulp-fname">{user.fullName}</p>
                  </div>
                </Link>
                <button
                  className={`ulp-follow-btn ${isFollowingUser(user.id) ? 'following' : ''}`}
                  onClick={() => toggleFollow(user.id)}
                >
                  {isFollowingUser(user.id) ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
