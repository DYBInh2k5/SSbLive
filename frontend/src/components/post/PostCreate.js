'use client';

import { useState, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Video, Smile, MapPin, X, Loader2 } from 'lucide-react';
import { createPost } from '../../store/slices/postsSlice';
import { toast } from 'react-hot-toast';

const PostCreate = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { creating } = useSelector((state) => state.posts);

  const [expanded, setExpanded] = useState(false);
  const [content, setContent] = useState('');
  const [privacy, setPrivacy] = useState('public');
  const [previewImages, setPreviewImages] = useState([]);
  const fileRef = useRef(null);

  const avatarSrc = user?.avatarUrl || `https://i.pravatar.cc/150?img=10`;
  const initials = user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : 'U';
  const firstName = user?.firstName ?? 'bạn';

  const handleImagePick = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviewImages((prev) => [...prev, ...urls]);
  };

  const removeImage = (idx) => {
    setPreviewImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      toast.error('Vui lòng nhập nội dung bài viết');
      return;
    }
    try {
      await dispatch(createPost({
        content: content.trim(),
        privacy,
        postType: 'text',
      })).unwrap();
      setContent('');
      setPreviewImages([]);
      setExpanded(false);
    } catch {
      // handled in slice
    }
  }, [dispatch, content, privacy]);

  const cancel = () => {
    setContent('');
    setPreviewImages([]);
    setExpanded(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      {/* Top row: avatar + input trigger */}
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-pink-100 flex-shrink-0">
          <img src={avatarSrc} alt={initials} className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white"
               style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
            {initials}
          </div>
        </div>
        <button
          onClick={() => setExpanded(true)}
          className="flex-1 text-left bg-gray-100 rounded-full px-4 py-2.5 text-sm text-gray-400 hover:bg-gray-200 transition-colors cursor-text"
        >
          Bạn đang nghĩ gì, {firstName}?
        </button>
      </div>

      {/* Expanded form */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-4 overflow-hidden"
          >
            <form onSubmit={handleSubmit}>
              {/* Textarea */}
              <textarea
                autoFocus
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={`Bạn đang nghĩ gì, ${firstName}?`}
                rows={4}
                className="w-full resize-none outline-none text-gray-800 text-base placeholder-gray-400 leading-relaxed"
              />

              {/* Image previews */}
              {previewImages.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {previewImages.map((src, i) => (
                    <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-200">
                      <img src={src} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Toolbar */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1">
                  <input ref={fileRef} type="file" accept="image/*,video/*" multiple hidden onChange={handleImagePick} />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-green-600 hover:bg-green-50 px-3 py-2 rounded-xl transition-colors"
                  >
                    <Image className="w-4 h-4" />
                    <span className="hidden sm:inline">Ảnh/Video</span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-yellow-500 hover:bg-yellow-50 px-3 py-2 rounded-xl transition-colors"
                  >
                    <Smile className="w-4 h-4" />
                    <span className="hidden sm:inline">Cảm xúc</span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-500 hover:bg-blue-50 px-3 py-2 rounded-xl transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    <span className="hidden sm:inline">Địa điểm</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={privacy}
                    onChange={(e) => setPrivacy(e.target.value)}
                    className="text-xs text-gray-500 border border-gray-200 rounded-lg px-2 py-1.5 outline-none cursor-pointer"
                  >
                    <option value="public">🌍 Công khai</option>
                    <option value="friends">👥 Bạn bè</option>
                    <option value="private">🔒 Riêng tư</option>
                  </select>
                  <button
                    type="button"
                    onClick={cancel}
                    className="btn-ghost text-sm py-2 px-3"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={!content.trim() || creating}
                    className="btn-primary text-sm py-2 px-5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {creating ? (
                      <span className="flex items-center gap-1.5">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Đang đăng...
                      </span>
                    ) : (
                      'Đăng bài'
                    )}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick action buttons when collapsed */}
      {!expanded && (
        <div className="flex items-center justify-around mt-3 pt-3 border-t border-gray-100">
          <button
            onClick={() => setExpanded(true)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 hover:bg-green-50 px-4 py-2 rounded-xl transition-colors"
          >
            <Image className="w-4 h-4" />
            <span>Ảnh/Video</span>
          </button>
          <button
            onClick={() => setExpanded(true)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-yellow-500 hover:bg-yellow-50 px-4 py-2 rounded-xl transition-colors"
          >
            <Smile className="w-4 h-4" />
            <span>Cảm xúc</span>
          </button>
          <button
            onClick={() => setExpanded(true)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-500 hover:bg-blue-50 px-4 py-2 rounded-xl transition-colors"
          >
            <MapPin className="w-4 h-4" />
            <span>Địa điểm</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default PostCreate;
