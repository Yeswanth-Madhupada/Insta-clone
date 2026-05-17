import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ThemeToggle } from '../context/ThemeContext';
import { currentUser, allUsers } from '../data/mockData';
import { User } from '../types';
import './Navbar.css';

export default function Navbar() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [search, setSearch]               = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [mobileSearch, setMobileSearch]   = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileResults, setMobileResults] = useState<User[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => location.pathname === path;

  const runSearch = (val: string) => {
    if (!val.trim()) return [];
    const q = val.toLowerCase();
    return allUsers.filter(u =>
      u.username.toLowerCase().includes(q) || u.fullName.toLowerCase().includes(q)
    ).slice(0, 6);
  };

  const handleDesktopSearch = (val: string) => {
    setSearch(val);
    setSearchResults(runSearch(val));
  };

  const handleMobileSearch = (val: string) => {
    setMobileSearch(val);
    setMobileResults(runSearch(val));
  };

  const clearDesktop = () => { setSearch(''); setSearchResults([]); };
  const clearMobile  = () => { setMobileSearch(''); setMobileResults([]); };

  /* close dropdown on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        clearDesktop();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const ResultList = ({ results, onClose }: { results: User[]; onClose: () => void }) => (
    <div className="search-dropdown">
      {results.length > 0 ? results.map(user => (
        <Link
          key={user.id}
          to={`/profile/${user.username}`}
          className="search-result-item"
          onClick={onClose}
        >
          <img src={user.avatar} alt={user.username} className="search-result-avatar" />
          <div>
            <p className="search-result-username">{user.username}</p>
            <p className="search-result-fullname">{user.fullName}</p>
          </div>
        </Link>
      )) : (
        <p className="search-no-results">No users found</p>
      )}
    </div>
  );

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/home" className="navbar-logo">Instagram</Link>

          {/* Search — desktop */}
          <div className="navbar-search-wrap desktop-only" ref={wrapRef}>
            <div className="navbar-search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search users"
                value={search}
                onChange={e => handleDesktopSearch(e.target.value)}
              />
              {search && (
                <button className="search-clear-btn" onClick={clearDesktop} aria-label="Clear">×</button>
              )}
            </div>
            {search && <ResultList results={searchResults} onClose={clearDesktop} />}
          </div>

          {/* Right icons */}
          <div className="navbar-icons">
            {/* Search toggle — mobile */}
            <button
              className={`nav-icon-btn mobile-only ${mobileSearchOpen ? 'active' : ''}`}
              onClick={() => { setMobileSearchOpen(o => !o); clearMobile(); }}
              aria-label="Search"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <Link to="/home" className={`nav-icon-btn ${isActive('/home') ? 'active' : ''}`} aria-label="Home">
              <svg width="22" height="22" viewBox="0 0 24 24" fill={isActive('/home') ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </Link>

            <Link to="/explore" className={`nav-icon-btn ${isActive('/explore') ? 'active' : ''}`} aria-label="Explore">
              <svg width="22" height="22" viewBox="0 0 24 24" fill={isActive('/explore') ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            </Link>

            <button className="nav-icon-btn" aria-label="Create post" onClick={() => navigate('/home')}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </button>

            <ThemeToggle />

            <Link to="/profile" className="navbar-avatar-link" aria-label="Profile">
              <img
                src={currentUser.avatar}
                alt={currentUser.username}
                className={`navbar-avatar ${isActive('/profile') ? 'navbar-avatar--active' : ''}`}
              />
            </Link>
          </div>
        </div>

        {/* Mobile search bar */}
        {mobileSearchOpen && (
          <div className="navbar-search-mobile">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search users"
              value={mobileSearch}
              onChange={e => handleMobileSearch(e.target.value)}
              autoFocus
            />
            {mobileSearch && (
              <button className="search-clear-btn" onClick={clearMobile}>×</button>
            )}
          </div>
        )}
        {mobileSearchOpen && mobileSearch && (
          <ResultList results={mobileResults} onClose={() => { setMobileSearchOpen(false); clearMobile(); }} />
        )}
      </nav>

      {/* Bottom navigation — mobile */}
      <div className="bottom-nav">
        <Link to="/home"    className={`bottom-nav-item ${isActive('/home')    ? 'active' : ''}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill={isActive('/home') ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </Link>
        <Link to="/explore" className={`bottom-nav-item ${isActive('/explore') ? 'active' : ''}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill={isActive('/explore') ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </svg>
        </Link>
        <button className="bottom-nav-item" aria-label="Create">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        </button>
        <Link to="/profile" className={`bottom-nav-item ${isActive('/profile') ? 'active' : ''}`}>
          <img src={currentUser.avatar} alt="" className="bottom-nav-avatar" />
        </Link>
      </div>
    </>
  );
}
