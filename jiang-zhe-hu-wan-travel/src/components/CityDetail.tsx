import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { motion } from 'framer-motion';
import DocumentEditor from './DocumentEditor';
import PhotoGallery from './PhotoGallery';
import PhotoUpload from './PhotoUpload';
import { provinceGroups } from '../data/cities';
import { getDocuments, saveDocument, deleteDocument, getPhotos, savePhoto, deletePhoto } from '../db';
import type { City, TravelDocument, Photo } from '../types';

type Tab = 'documents' | 'photos';

export default function CityDetail() {
  const { cityId } = useParams<{ cityId: string }>();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('documents');
  const [city, setCity] = useState<City | null>(null);
  const [documents, setDocuments] = useState<TravelDocument[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [editingDoc, setEditingDoc] = useState<TravelDocument | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!cityId) return;
    for (const group of provinceGroups) {
      const found = group.cities.find((c) => c.id === cityId);
      if (found) {
        setCity(found);
        break;
      }
    }
    if (!city) setLoading(false);
  }, [cityId]);

  useEffect(() => {
    if (!cityId) return;
    loadData();
  }, [cityId]);

  const loadData = async () => {
    if (!cityId) return;
    setLoading(true);
    const [docs, phs] = await Promise.all([
      getDocuments(cityId),
      getPhotos(cityId),
    ]);
    setDocuments(docs);
    setPhotos(phs);
    setLoading(false);
  };

  const handleSaveDoc = async (title: string, content: string) => {
    if (!cityId) return;
    const now = new Date().toISOString();
    if (editingDoc) {
      const updated = { ...editingDoc, title, content, updatedAt: now };
      await saveDocument(updated);
    } else {
      const newDoc: TravelDocument = {
        id: uuidv4(),
        cityId,
        title,
        content,
        createdAt: now,
        updatedAt: now,
      };
      await saveDocument(newDoc);
    }
    setShowEditor(false);
    setEditingDoc(null);
    loadData();
  };

  const handleDeleteDoc = async (id: string) => {
    await deleteDocument(id);
    loadData();
  };

  const handleUploadPhoto = async (dataUrl: string, caption: string) => {
    if (!cityId) return;
    const photo: Photo = {
      id: uuidv4(),
      cityId,
      dataUrl,
      caption,
      createdAt: new Date().toISOString(),
    };
    await savePhoto(photo);
    loadData();
  };

  const handleDeletePhoto = async (id: string) => {
    await deletePhoto(id);
    loadData();
  };

  if (!city) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-400">城市未找到</p>
        <button onClick={() => navigate('/')} className="mt-4 text-amber-500 hover:text-amber-600">返回首页</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* 面包屑 */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-1 text-sm text-gray-400 hover:text-amber-500 transition-colors mb-4"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        返回
      </button>

      {/* 城市标题 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800 font-display">{city.name}</h1>
        <p className="text-gray-400 mt-1">{city.description}</p>
      </motion.div>

      {/* Tab 切换 */}
      <div className="flex gap-1 mb-6 bg-gray-100/50 rounded-xl p-1 w-fit">
        <button
          onClick={() => setTab('documents')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'documents' ? 'bg-white text-amber-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          📝 游记
        </button>
        <button
          onClick={() => setTab('photos')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'photos' ? 'bg-white text-amber-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          📷 相册
        </button>
      </div>

      {/* 内容区 */}
      {tab === 'documents' ? (
        <div>
          {!showEditor && (
            <button
              onClick={() => { setEditingDoc(null); setShowEditor(true); }}
              className="mb-6 px-4 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-600
                transition-colors font-medium text-sm shadow-lg shadow-amber-200"
            >
              + 写游记
            </button>
          )}

          {showEditor && (
            <DocForm
              initialDoc={editingDoc}
              onSave={handleSaveDoc}
              onCancel={() => { setShowEditor(false); setEditingDoc(null); }}
            />
          )}

          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin w-8 h-8 border-2 border-amber-300 border-t-amber-600 rounded-full mx-auto" />
            </div>
          ) : documents.length === 0 && !showEditor ? (
            <div className="text-center py-16 text-gray-400">
              <span className="text-5xl block mb-3">📖</span>
              <p>还没有游记，开始记录你的故事吧</p>
            </div>
          ) : (
            <div className="space-y-4">
              {documents.map((doc) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card p-5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-700">{doc.title}</h3>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {new Date(doc.createdAt).toLocaleDateString('zh-CN', {
                          year: 'numeric', month: 'long', day: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setEditingDoc(doc); setShowEditor(true); }}
                        className="text-xs text-gray-400 hover:text-amber-500 transition-colors"
                      >
                        编辑
                      </button>
                      <button
                        onClick={() => handleDeleteDoc(doc.id)}
                        className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                      >
                        删除
                      </button>
                    </div>
                  </div>
                  <div
                    className="prose prose-sm max-w-none text-gray-600"
                    dangerouslySetInnerHTML={{ __html: doc.content }}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="mb-6">
            <PhotoUpload onUpload={handleUploadPhoto} />
          </div>
          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin w-8 h-8 border-2 border-amber-300 border-t-amber-600 rounded-full mx-auto" />
            </div>
          ) : (
            <PhotoGallery photos={photos} onDelete={handleDeletePhoto} />
          )}
        </div>
      )}
    </div>
  );
}

function DocForm({
  initialDoc,
  onSave,
  onCancel,
}: {
  initialDoc: TravelDocument | null;
  onSave: (title: string, content: string) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initialDoc?.title || '');
  const [content, setContent] = useState(initialDoc?.content || '');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) return;
    setSaving(true);
    await onSave(title, content);
    setSaving(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-5 mb-6"
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="游记标题"
        className="w-full text-lg font-semibold mb-4 px-0 py-1 border-0 border-b-2 border-gray-100
          focus:outline-none focus:border-amber-300 transition-colors bg-transparent text-gray-700
          placeholder:text-gray-300"
      />
      <DocumentEditor
        content={content}
        onChange={setContent}
        placeholder="写下你在旅途中的感受..."
      />
      <div className="flex justify-end gap-3 mt-4">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          取消
        </button>
        <button
          onClick={handleSubmit}
          disabled={!title.trim() || saving}
          className="px-5 py-2 text-sm bg-amber-500 text-white rounded-xl hover:bg-amber-600
            transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? '保存中...' : '保存'}
        </button>
      </div>
    </motion.div>
  );
}
