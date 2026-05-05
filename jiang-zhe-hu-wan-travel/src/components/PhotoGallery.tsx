import { motion } from 'framer-motion';
import type { Photo } from '../types';

export default function PhotoGallery({
  photos,
  onDelete,
}: {
  photos: Photo[];
  onDelete: (id: string) => void;
}) {
  if (photos.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <span className="text-5xl block mb-3">📸</span>
        <p>还没有照片，点击上方按钮上传吧</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {photos.map((photo, i) => (
        <motion.div
          key={photo.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="group relative rounded-xl overflow-hidden card p-0"
        >
          <div className="aspect-square">
            <img
              src={photo.dataUrl}
              alt={photo.caption}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent
            opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <p className="text-white text-sm truncate">{photo.caption || '📷 照片'}</p>
              <p className="text-white/60 text-xs mt-1">{new Date(photo.createdAt).toLocaleDateString('zh-CN')}</p>
            </div>
          </div>
          <button
            onClick={() => onDelete(photo.id)}
            className="absolute top-2 right-2 w-7 h-7 bg-red-500/80 text-white rounded-full
              text-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
          >
            ×
          </button>
        </motion.div>
      ))}
    </div>
  );
}
