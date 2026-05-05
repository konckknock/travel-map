import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PhotoUpload({
  onUpload,
}: {
  onUpload: (dataUrl: string, caption: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState('');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleConfirm = () => {
    if (preview) {
      onUpload(preview, caption);
      setPreview(null);
      setCaption('');
    }
  };

  const handleCancel = () => {
    setPreview(null);
    setCaption('');
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <>
      <button
        onClick={() => inputRef.current?.click()}
        className="px-4 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-600
          transition-colors font-medium text-sm shadow-lg shadow-amber-200"
      >
        + 上传照片
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />

      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={handleCancel}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={preview} alt="preview" className="w-full rounded-xl max-h-64 object-cover mb-4" />
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="给这张照片写个说明..."
                className="w-full px-4 py-2 border border-gray-200 rounded-xl mb-4 text-sm
                  focus:outline-none focus:ring-2 focus:ring-amber-300"
                autoFocus
              />
              <div className="flex gap-3">
                <button onClick={handleCancel} className="flex-1 py-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors">
                  取消
                </button>
                <button
                  onClick={handleConfirm}
                  className="flex-1 py-2 rounded-xl bg-amber-500 text-white hover:bg-amber-600 transition-colors font-medium"
                >
                  确认上传
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
