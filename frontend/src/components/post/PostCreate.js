'use client';

import { useState, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Video, Smile, MapPin, X, Loader2, Upload } from 'lucide-react';
import { createPost } from '../../store/slices/postsSlice';
import api from '../../services/api';
import { toast } from 'react-hot-toast';

const PostCreate = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { creating } = useSelector((state) => state.posts);

  const [expanded, setExpanded] = useState(false);
  const [content, setContent] = useState('');
  const [privacy, setPrivacy] = useState('public');
  const [mediaFiles, setMediaFiles] = useState([]); // { file, preview, uploading, url, error }
  const fileRef = useRef(null);

  const avatarSrc = user?.avatarUrl || `https://i.pravatar.cc/150?img=10`;
  const initials = user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : 'U';
  const firstName = user?.firstName ?? 'bạn';

  // Upload một file lên Cloudinary qua backend
  const uploadFile = async (file, index) => {
    const formData = new FormData();
    formData.append('media', file);

    try {
      setMediaFiles((prev) =>
        prev.map((m, i) => i === index ? { ...m, uploading: true, error: null } : m)
      );

      const res = await api.post('/upload/post-media', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => {
          const pct = Math.round((e.loaded * 100) / e.total);
          setMediaFiles((prev) =>
            prev.map((m, i) => i === index ? { ...m, progress: pct } : m)
          );
        },
      });

      const uploadedUrl = res.data?.files?.[0]?.url || res.data?.file?.url;

      setMediaFiles((prev) =>
        prev.map((m, i) => i === index ? { ...m, uploading: false, url: uploadedUrl, progress: 100 } : m)
      );

      return uploadedUrl;
    } catch (err) {
      setMediaFiles((prev) =>
        prev.map((m, i) => i === index ? { ...m, uploading: false, error: 'Upload thất bại' } : m)
      );
      return null;
    }
  };

  const handleImagePick = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const newEntries = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      uploading: false,
      url: null,
      progress: 0,
      error: null,
    }));

    setMediaFiles((prev) => {
      const updated = [...prev, ...newEntries];
      // Trigger uploads for new entries
      newEntries.forEach((_, i) => {
        const idx = prev.length + i;
        uploadFile(files[i], idx);
      });
      return updated;
    });

    // Reset input so same file can be picked again
    e.target.value = '';
  };

  const removeMedia = (idx) => {
    setMediaFiles((prev) => {
      const item = prev[idx];
      if (item?.preview) URL.revokeObjectURL(item.preview);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!content.trim() && mediaFiles.length === 0) {
      toast.error('Vui lòng nhập nội dung hoặc chọn ảnh');
      return;
    }

    const stillUploading = mediaFiles.some((m) => m.uploading);
    if (stillUploading) {
      toast.error('Đang upload ảnh, vui lòng chờ...');
      return;
    }

    const failedUploads = mediaFiles.filter((m) => m.error || (!m.url && !m.uploading));
    if (failedUploads.length > 0) {
      toast.error('Một số ảnh upload thất bại, vui lòng xóa và thử lại');
      return;
    }

    const mediaUrls = mediaFiles.map((m) => m.url).filter(Boolean);
    const postType = mediaUrls.length > 0 ? 'image' : 'text';

    try {
      await dispatch(createPost({
        content: content.trim(),
        privacy,
        postType,
        mediaUrls,
      })).unwrap();
      setContent('');
      setMediaFiles([]);
      setExpanded(false);
    } catch {
      // handled in slice
    }
  }, [dispatch, content, privacy, mediaFiles]);

  const cancel = () => {
    mediaFiles.forEach((m) => { if (m.preview) URL.revokeObjectURL(m.preview); });
    setContent('');
    setMediaFiles([]);
    setExpanded(false);
  };

  const isSubmittable = (content.trim() || mediaFiles.length > 0) &&
    !mediaFiles.some((m) => m.uploading) && !creating;

  return (
    <div className="card-glass rounded-2xl p-4">
      {/* Top row */}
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
          className="flex-1 text-left bg-gray-100/80 rounded-full px-4 py-2.5 text-sm text-gray-400 hover:bg-pink-50 hover:text-pink-500 transition-colors cursor-text"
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
              <div className="relative">
                <textarea
                  autoFocus
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  maxLength={5000}
                  placeholder={`Bạn đang nghĩ gì, ${firstName}?`}
                  rows={4}
                  className="w-full resize-none outline-none text-gray-800 text-base placeholder-gray-400 leading-relaxed bg-transparent focus:ring-2 focus:ring-pink-100 rounded-xl p-2 transition-all"
                />
                <span className={`absolute bottom-0 right-1 text-[11px] font-medium transition-colors ${content.length > 4700 ? 'text-pink-500' : 'text-gray-300'}`}>
                  {content.length}/5000
                </span>
              </div>

              {/* Media previews */}
              {mediaFiles.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {mediaFiles.map((m, i) => (
                    <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-200 bg-gray-50 group">
                      <img src={m.preview} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors pointer-events-none" />

                      {/* Upload progress overlay */}
                      {m.uploading && (
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-1">
                          <Loader2 className="w-5 h-5 text-white animate-spin" />
                          <span className="text-white text-xs font-medium">{m.progress}%</span>
                        </div>
                      )}

                      {/* Success indicator */}
                      {m.url && !m.uploading && (
                        <div className="absolute bottom-1 left-1 bg-green-500 rounded-full w-4 h-4 flex items-center justify-center">
                          <span className="text-white text-[9px] font-bold">✓</span>
                        </div>
                      )}

                      {/* Error indicator */}
                      {m.error && (
                        <div className="absolute inset-0 bg-red-500/60 flex items-center justify-center">
                          <span className="text-white text-xs font-medium text-center px-1">Lỗi</span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => removeMedia(i)}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/70 flex items-center justify-center text-white hover:bg-pink-600 active:scale-90 transition-all"
                        aria-label="Xóa ảnh"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Toolbar */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    hidden
                    onChange={handleImagePick}
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-green-600 hover:bg-green-50 px-3 py-2 rounded-xl active:scale-95 transition-all"
                  >
                    <Image className="w-4 h-4" />
                    <span className="hidden sm:inline">Ảnh/Video</span>
                  </button>
                  <button type="button"
                    className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-yellow-500 hover:bg-yellow-50 px-3 py-2 rounded-xl active:scale-95 transition-all">
                    <Smile className="w-4 h-4" />
                    <span className="hidden sm:inline">Cảm xúc</span>
                  </button>
                  <button type="button"
                    className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-500 hover:bg-blue-50 px-3 py-2 rounded-xl active:scale-95 transition-all">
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
                  <button type="button" onClick={cancel} className="btn-ghost text-sm py-2 px-3">
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={!isSubmittable}
                    className="btn-primary-glow text-sm py-2 px-5 rounded-xl"
                  >
                    {creating ? (
                      <span className="flex items-center gap-1.5">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Đang đăng...
                      </span>
                    ) : mediaFiles.some((m) => m.uploading) ? (
                      <span className="flex items-center gap-1.5">
                        <Upload className="w-4 h-4 animate-bounce" />
                        Đang upload...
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
          <button onClick={() => setExpanded(true)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 hover:bg-green-50 px-4 py-2 rounded-xl active:scale-95 transition-all">
            <Image className="w-4 h-4" /><span>Ảnh/Video</span>
          </button>
          <button onClick={() => setExpanded(true)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-yellow-500 hover:bg-yellow-50 px-4 py-2 rounded-xl active:scale-95 transition-all">
            <Smile className="w-4 h-4" /><span>Cảm xúc</span>
          </button>
          <button onClick={() => setExpanded(true)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-500 hover:bg-blue-50 px-4 py-2 rounded-xl active:scale-95 transition-all">
            <MapPin className="w-4 h-4" /><span>Địa điểm</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default PostCreate;
