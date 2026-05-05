import { useState, useRef, useEffect } from 'react';
import type { TravelNote as TravelNoteType, MapLevel } from '../types';
import './TravelNoteModal.css';

interface TravelNoteModalProps {
  area: MapLevel | null;
  isOpen: boolean;
  notes: TravelNoteType[];
  isLit: boolean;
  onClose: () => void;
  onSave: (note: TravelNoteType) => void;
  onDelete: (noteId: string) => void;
  onToggleLit: (adcode: string, name: string) => void;
}

const STORAGE_KEY = 'travel_notes';

export function getStoredNotes(): TravelNoteType[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveNotesToStorage(notes: TravelNoteType[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export default function TravelNoteModal({
  area,
  isOpen,
  notes,
  isLit,
  onClose,
  onSave,
  onDelete,
  onToggleLit,
}: TravelNoteModalProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const areaNotes = area ? notes.filter((n) => n.mapId === area.id) : [];

  useEffect(() => {
    if (isOpen) {
      setEditing(false);
      setEditingId(null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen, area?.id]);

  if (!isOpen || !area) return null;

  const handleStartNew = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setImages([]);
    setEditing(true);
  };

  const handleEdit = (note: TravelNoteType) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setImages(note.images);
    setEditing(true);
  };

  const handleSave = () => {
    if (!area || !title.trim()) return;

    const now = new Date().toISOString();
    const note: TravelNoteType = {
      id: editingId || `note_${Date.now()}`,
      mapId: area.id,
      title: title.trim(),
      content: content.trim(),
      images,
      createdAt: editingId
        ? (notes.find((n) => n.id === editingId)?.createdAt || now)
        : now,
      updatedAt: now,
    };

    onSave(note);
    setEditing(false);
    setEditingId(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string;
        setImages((prev) => [...prev, dataUrl]);
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (idx: number) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* 头部 */}
        <div className="modal-header">
          <div className="modal-title-area">
            <h2>{area.name}</h2>
            <button
              className={`btn-lit ${isLit ? 'lit' : ''}`}
              onClick={() => onToggleLit(area.id, area.name)}
              title={isLit ? '取消点亮' : '点亮此地'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={isLit ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span>{isLit ? '已点亮' : '点亮'}</span>
            </button>
          </div>
          <div className="modal-header-actions">
            {!editing && (
              <button className="btn-new-note" onClick={handleStartNew}>
                + 新建游记
              </button>
            )}
            <button className="btn-close" onClick={onClose}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* 编辑区 */}
        {editing && (
          <div className="modal-editor">
            <input
              type="text"
              className="editor-title"
              placeholder="游记标题..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
            <textarea
              className="editor-content"
              placeholder="写下你的旅行故事..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
            />
            <div className="editor-images">
              <div className="editor-images-grid">
                {images.map((img, idx) => (
                  <div key={idx} className="editor-image-item">
                    <img src={img} alt={`插图 ${idx + 1}`} onClick={() => setPreviewImage(img)} />
                    <button className="btn-remove-img" onClick={() => removeImage(idx)}>×</button>
                  </div>
                ))}
                <button className="btn-add-img" onClick={() => fileInputRef.current?.click()}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <span>添加图片</span>
                </button>
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" multiple hidden onChange={handleImageUpload} />
            </div>
            <div className="editor-actions">
              <button className="btn-save" onClick={handleSave}>保存游记</button>
              <button className="btn-cancel" onClick={() => { setEditing(false); setEditingId(null); }}>取消</button>
            </div>
          </div>
        )}

        {/* 游记列表 */}
        <div className="modal-notes-list">
          {areaNotes.length === 0 && !editing && (
            <div className="notes-empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <p>还没有游记</p>
              <p className="empty-hint">点击「新建游记」记录你在这里的故事</p>
            </div>
          )}
          {areaNotes.map((note) => (
            <article key={note.id} className="note-card">
              <h3>{note.title}</h3>
              <time className="note-time">
                {new Date(note.updatedAt).toLocaleString('zh-CN', {
                  year: 'numeric', month: 'long', day: 'numeric',
                  hour: '2-digit', minute: '2-digit',
                })}
              </time>
              <div className="note-text">
                {note.content.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              {note.images.length > 0 && (
                <div className="note-images">
                  {note.images.map((img, idx) => (
                    <img key={idx} src={img} alt={`插图 ${idx + 1}`} onClick={() => setPreviewImage(img)} />
                  ))}
                </div>
              )}
              <div className="note-actions">
                <button onClick={() => handleEdit(note)}>编辑</button>
                <button className="danger" onClick={() => onDelete(note.id)}>删除</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 图片预览 */}
      {previewImage && (
        <div className="image-preview-overlay" onClick={() => setPreviewImage(null)}>
          <img src={previewImage} alt="预览" />
        </div>
      )}
    </div>
  );
}
