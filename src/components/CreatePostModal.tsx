import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { currentUser } from '../data/mockData';
import { PostPrivacy } from '../types';
import './CreatePostModal.css';

export default function CreatePostModal() {
  const { closeCreate, addPost } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);

  const [files, setFiles]           = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [activeIdx, setActiveIdx]   = useState(0);
  const [dragging, setDragging]     = useState(false);

  const [caption, setCaption]   = useState('');
  const [tags, setTags]         = useState('');
  const [privacy, setPrivacy]   = useState<PostPrivacy>('everyone');
  const [errors, setErrors]     = useState<{ media?: string; caption?: string }>({});

  /* revoke blob URLs on unmount */
  useEffect(() => () => { previewUrls.forEach(u => URL.revokeObjectURL(u)); }, [previewUrls]);

  const loadFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const arr = Array.from(fileList).filter(f => f.type.startsWith('image/') || f.type.startsWith('video/'));
    if (!arr.length) return;
    previewUrls.forEach(u => URL.revokeObjectURL(u));
    const urls = arr.map(f => URL.createObjectURL(f));
    setFiles(arr);
    setPreviewUrls(urls);
    setActiveIdx(0);
    setErrors(e => ({ ...e, media: undefined }));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    loadFiles(e.dataTransfer.files);
  };

  const handleShare = () => {
    const errs: typeof errors = {};
    if (!previewUrls.length)  errs.media   = 'Please select at least one photo or video';
    if (!caption.trim())      errs.caption = 'Caption is required';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const hashArr = tags.trim()
      ? tags.trim().split(/\s+/).map(t => t.startsWith('#') ? t : `#${t}`)
      : [];

    addPost({
      id: `post_${Date.now()}`,
      user: currentUser,
      imageUrl: previewUrls[0],
      mediaType: files[0]?.type.startsWith('video/') ? 'video' : 'image',
      caption: caption.trim(),
      hashtags: hashArr,
      likedBy: [],
      commentsCount: 0,
      createdAt: 'Just now',
      privacy,
    });
    closeCreate();
  };

  const isVideoAt = (i: number) => files[i]?.type.startsWith('video/');

  const privacyOpts: { value: PostPrivacy; label: string; desc: string }[] = [
    { value: 'everyone',  label: 'Everyone',       desc: 'Anyone on Instagram can see this post' },
    { value: 'followers', label: 'Followers only', desc: 'Only your followers can see this post' },
    { value: 'only_me',   label: 'Only me',        desc: 'Only you can see this post' },
  ];

  return (
    <div className="cp-overlay" onClick={closeCreate}>
      <div className="cp-modal" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="cp-header">
          <h2 className="cp-title">Create new post</h2>
          <button className="cp-close-btn" onClick={closeCreate} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="cp-body">

          {/* Left — media upload / preview */}
          <div className="cp-preview-panel">
            {previewUrls.length === 0 ? (
              <div
                className={`cp-upload-zone ${dragging ? 'dragging' : ''} ${errors.media ? 'cp-upload-zone--err' : ''}`}
                onClick={() => fileRef.current?.click()}
                onDragOver={e => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
              >
                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
                <p className="cp-upload-hint">Drag photos &amp; videos here</p>
                <span className="cp-upload-sub">or</span>
                <button type="button" className="cp-upload-btn" onClick={e => { e.stopPropagation(); fileRef.current?.click(); }}>
                  Select from computer
                </button>
                {errors.media && <p className="cp-upload-err">{errors.media}</p>}
              </div>
            ) : (
              <div className="cp-media-wrap">
                {/* Main preview */}
                <div className="cp-main-preview">
                  {isVideoAt(activeIdx) ? (
                    <video src={previewUrls[activeIdx]} className="cp-img" controls muted />
                  ) : (
                    <img src={previewUrls[activeIdx]} alt="preview" className="cp-img" />
                  )}

                  {/* Prev / Next arrows */}
                  {previewUrls.length > 1 && activeIdx > 0 && (
                    <button className="cp-nav-btn cp-nav-btn--prev" onClick={() => setActiveIdx(i => i - 1)}>‹</button>
                  )}
                  {previewUrls.length > 1 && activeIdx < previewUrls.length - 1 && (
                    <button className="cp-nav-btn cp-nav-btn--next" onClick={() => setActiveIdx(i => i + 1)}>›</button>
                  )}

                  {/* Dot indicators */}
                  {previewUrls.length > 1 && (
                    <div className="cp-dots">
                      {previewUrls.map((_, i) => (
                        <button key={i} className={`cp-dot ${i === activeIdx ? 'active' : ''}`} onClick={() => setActiveIdx(i)} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Thumbnail strip */}
                {previewUrls.length > 1 && (
                  <div className="cp-thumbs">
                    {previewUrls.map((url, i) => (
                      <button key={i} className={`cp-thumb ${i === activeIdx ? 'active' : ''}`} onClick={() => setActiveIdx(i)}>
                        {isVideoAt(i)
                          ? <div className="cp-thumb-video">▶</div>
                          : <img src={url} alt="" />
                        }
                      </button>
                    ))}
                  </div>
                )}

                <button className="cp-change-btn" onClick={() => fileRef.current?.click()}>
                  Change selection ({previewUrls.length} file{previewUrls.length > 1 ? 's' : ''})
                </button>
              </div>
            )}

            <input
              ref={fileRef}
              type="file"
              accept="image/*,video/*"
              multiple
              style={{ display: 'none' }}
              onChange={e => loadFiles(e.target.files)}
            />
          </div>

          {/* Right — form */}
          <div className="cp-form-panel">
            <div className="cp-user-row">
              <img src={currentUser.avatar} alt="" className="cp-user-avatar" />
              <span className="cp-user-name">{currentUser.username}</span>
            </div>

            <div className="cp-field">
              <label className="cp-label">Caption <span className="cp-required">*</span></label>
              <textarea
                className={`cp-textarea ${errors.caption ? 'cp-input--err' : ''}`}
                placeholder="Write a caption…"
                value={caption}
                onChange={e => { setCaption(e.target.value); setErrors(f => ({ ...f, caption: undefined })); }}
                rows={4}
                maxLength={2200}
              />
              <span className="cp-char">{caption.length}/2200</span>
              {errors.caption && <span className="cp-err-text">{errors.caption}</span>}
            </div>

            <div className="cp-field">
              <label className="cp-label">Hashtags</label>
              <input
                className="cp-input"
                placeholder="#nature #travel (space-separated)"
                value={tags}
                onChange={e => setTags(e.target.value)}
              />
            </div>

            <div className="cp-field">
              <label className="cp-label">Audience</label>
              <div className="cp-privacy-list">
                {privacyOpts.map(opt => (
                  <label key={opt.value} className={`cp-privacy-row ${privacy === opt.value ? 'selected' : ''}`}>
                    <input type="radio" name="cp-privacy" value={opt.value}
                      checked={privacy === opt.value} onChange={() => setPrivacy(opt.value)} />
                    <span className="cp-privacy-icon">
                      {opt.value === 'everyone' && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                          <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
                        </svg>
                      )}
                      {opt.value === 'followers' && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                          <circle cx="9" cy="7" r="4"/>
                          <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
                        </svg>
                      )}
                      {opt.value === 'only_me' && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="11" width="18" height="11" rx="2"/>
                          <path d="M7 11V7a5 5 0 0110 0v4"/>
                        </svg>
                      )}
                    </span>
                    <div className="cp-privacy-text">
                      <span className="cp-privacy-label">{opt.label}</span>
                      <span className="cp-privacy-desc">{opt.desc}</span>
                    </div>
                    {privacy === opt.value && (
                      <svg className="cp-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="cp-footer">
          <button className="cp-cancel-btn" onClick={closeCreate}>Cancel</button>
          <button className="cp-share-btn" onClick={handleShare}>Share</button>
        </div>
      </div>
    </div>
  );
}
