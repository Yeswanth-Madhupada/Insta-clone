import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../context/ThemeContext';
import { useApp, ProfileInfo } from '../context/AppContext';
import { currentUser, allUsers } from '../data/mockData';
import { User } from '../types';
import './Navbar.css';

export default function Navbar() {
  const { openCreate, profileInfo, updateProfile } = useApp();
  const location  = useLocation();
  const navigate  = useNavigate();

  /* ── Search ── */
  const [search, setSearch]               = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [mobileSearch, setMobileSearch]   = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileResults, setMobileResults] = useState<User[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);

  /* ── Profile dropdown ── */
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  /* ── Edit profile modal ── */
  const [editOpen, setEditOpen]   = useState(false);
  const [editForm, setEditForm]   = useState<ProfileInfo>({ ...profileInfo });
  const [editErrors, setEditErrors] = useState<{ fullName?: string }>({});

  const openEditProfile = () => {
    setEditForm({ ...profileInfo });
    setEditErrors({});
    setProfileMenuOpen(false);
    setEditOpen(true);
  };

  const handleEditSave = () => {
    if (!editForm.fullName.trim()) { setEditErrors({ fullName: 'Full name is required' }); return; }
    updateProfile({ ...editForm, fullName: editForm.fullName.trim(), bio: editForm.bio.trim(), website: editForm.website.trim() });
    setEditOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  const runSearch = (val: string) => {
    if (!val.trim()) return [];
    const q = val.toLowerCase();
    return allUsers.filter(u =>
      u.username.toLowerCase().includes(q) || u.fullName.toLowerCase().includes(q)
    ).slice(0, 6);
  };

  const handleDesktopSearch = (val: string) => { setSearch(val); setSearchResults(runSearch(val)); };
  const handleMobileSearch  = (val: string) => { setMobileSearch(val); setMobileResults(runSearch(val)); };
  const clearDesktop = () => { setSearch(''); setSearchResults([]); };
  const clearMobile  = () => { setMobileSearch(''); setMobileResults([]); };

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) clearDesktop();
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileMenuOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const ResultList = ({ results, onClose }: { results: User[]; onClose: () => void }) => (
    <div className="search-dropdown">
      {results.length > 0 ? results.map(user => (
        <Link key={user.id} to={`/profile/${user.username}`} className="search-result-item" onClick={onClose}>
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
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input type="text" placeholder="Search users" value={search} onChange={e => handleDesktopSearch(e.target.value)} />
              {search && <button className="search-clear-btn" onClick={clearDesktop} aria-label="Clear">×</button>}
            </div>
            {search && <ResultList results={searchResults} onClose={clearDesktop} />}
          </div>

          {/* Right icons */}
          <div className="navbar-icons">
            <button
              className={`nav-icon-btn mobile-only ${mobileSearchOpen ? 'active' : ''}`}
              onClick={() => { setMobileSearchOpen(o => !o); clearMobile(); }}
              aria-label="Search"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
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

            <button className="nav-icon-btn" aria-label="Create post" onClick={openCreate}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </button>

            <ThemeToggle />

            {/* Profile avatar — dropdown trigger */}
            <div className="navbar-profile-wrap" ref={profileRef}>
              <button
                className={`navbar-avatar-btn ${isActive('/profile') || profileMenuOpen ? 'active' : ''}`}
                onClick={() => setProfileMenuOpen(o => !o)}
                aria-label="Profile menu"
              >
                <img src={currentUser.avatar} alt={currentUser.username} className="navbar-avatar" />
              </button>

              {profileMenuOpen && (
                <div className="navbar-profile-dropdown">
                  <Link to="/profile" className="navbar-profile-item" onClick={() => setProfileMenuOpen(false)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                    Profile
                  </Link>
                  <button className="navbar-profile-item" onClick={openEditProfile}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                    Edit Profile
                  </button>
                  <button className="navbar-profile-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3"/>
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                    </svg>
                    Settings
                  </button>
                  <div className="navbar-profile-divider" />
                  <button
                    className="navbar-profile-item navbar-profile-item--danger"
                    onClick={() => { setProfileMenuOpen(false); navigate('/login'); }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                      <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                    </svg>
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile search bar */}
        {mobileSearchOpen && (
          <div className="navbar-search-mobile">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="Search users" value={mobileSearch}
              onChange={e => handleMobileSearch(e.target.value)} autoFocus />
            {mobileSearch && <button className="search-clear-btn" onClick={clearMobile}>×</button>}
          </div>
        )}
        {mobileSearchOpen && mobileSearch && (
          <ResultList results={mobileResults} onClose={() => { setMobileSearchOpen(false); clearMobile(); }} />
        )}
      </nav>

      {/* Bottom navigation — mobile */}
      <div className="bottom-nav">
        <Link to="/home" className={`bottom-nav-item ${isActive('/home') ? 'active' : ''}`}>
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
        <button className="bottom-nav-item" aria-label="Create" onClick={openCreate}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        </button>
        <Link to="/profile" className={`bottom-nav-item ${isActive('/profile') ? 'active' : ''}`}>
          <img src={currentUser.avatar} alt="" className="bottom-nav-avatar" />
        </Link>
      </div>

      {/* ── Edit Profile Modal ── */}
      {editOpen && (
        <div className="nb-modal-overlay" onClick={() => setEditOpen(false)}>
          <div className="nb-modal-box" onClick={e => e.stopPropagation()}>
            <div className="nb-modal-header">
              <h3>Edit Profile</h3>
              <button className="nb-modal-close" onClick={() => setEditOpen(false)} aria-label="Close">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="nb-modal-avatar-row">
              <img src={currentUser.avatar} alt="" className="nb-modal-avatar" />
            </div>
            <div className="nb-edit-fields">
              <div className="nb-edit-field">
                <label className="nb-edit-label">Full Name</label>
                <input
                  className={`nb-edit-input ${editErrors.fullName ? 'nb-edit-input--err' : ''}`}
                  value={editForm.fullName}
                  onChange={e => { setEditForm(f => ({ ...f, fullName: e.target.value })); setEditErrors({}); }}
                  placeholder="Full Name"
                />
                {editErrors.fullName && <span className="nb-edit-error">{editErrors.fullName}</span>}
              </div>
              <div className="nb-edit-field">
                <label className="nb-edit-label">Username</label>
                <input className="nb-edit-input" value={editForm.username}
                  onChange={e => setEditForm(f => ({ ...f, username: e.target.value }))} placeholder="Username" />
              </div>
              <div className="nb-edit-field">
                <label className="nb-edit-label">Bio</label>
                <textarea className="nb-edit-textarea" value={editForm.bio} rows={3} maxLength={150}
                  onChange={e => setEditForm(f => ({ ...f, bio: e.target.value }))} placeholder="Write a short bio…" />
                <span className="nb-edit-count">{editForm.bio.length}/150</span>
              </div>
              <div className="nb-edit-field">
                <label className="nb-edit-label">Website</label>
                <input className="nb-edit-input" value={editForm.website}
                  onChange={e => setEditForm(f => ({ ...f, website: e.target.value }))} placeholder="Website" />
              </div>
            </div>
            <div className="nb-modal-actions">
              <button className="nb-btn nb-btn--cancel" onClick={() => setEditOpen(false)}>Cancel</button>
              <button className="nb-btn nb-btn--save"   onClick={handleEditSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
