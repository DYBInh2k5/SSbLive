'use client';

import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useRouter } from 'next/navigation';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Trash2,
  Edit3,
  Flag,
  Send,
} from 'lucide-react';
import { likePost, deletePost, commentOnPost } from '../../store/slices/postsSlice';

/* ── Media grid ── */
const MediaGrid = ({ urls }) => {
  if (!urls || urls.length === 0) return null;

  if (urls.length === 1) {
    return (
      <div className="rounded-xl overflow-hidden mt-3">
        <img src={urls[0]} alt="post media" className="w-full max-h-96 object-cover" />
      </div>
    );
  }
  if (urls.length === 2) {
    return (
      <div className="grid grid-cols-2 gap-1 mt-3 rounded-xl overflow-hidden">
        {urls.map((u, i) => (
          <img key={i} src={u} alt="" className="w-full h-52 object-cover" />
        ))}
      </div>
    );
  }
  // 3+ images: mosaic 2+1
  return (
    <div className="grid grid-cols-2 gap-1 mt-3 rounded-xl overflow-hidden">
      <img src={urls[0]} alt="" className="w-full h-52 object-cover row-span-2" />
      <img src={urls[1]} alt="" className="w-full h-25 object-cover" style={{ height: '6.4rem' }} />
      <div className="relative">
        <img src={urls[2]} alt="" className="w-full h-25 object-cover" style={{ height: '6.4rem' }} />
        {urls.length > 3 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded">
            <span className="text-white font-bold text-xl">+{urls.length - 3}</span>
          </div>
        )}
      </div>
    </div>
  );
};

/* ── Hashtags ── */
const renderContent = (text) => {
  if (!text) return null;
  const parts = text.split(/(#\w+)/g);
  return parts.map((part, i) =>
    part.startsWith('#')
      ? <span key={i} className="text-pink-500 font-medium hover:underline cursor-pointer">{part}</span>
      : part
  );
};

/* ── Main component ── */
const PostCard = ({ post }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const router = useRouter();

  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [showComments, setShowComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [likeAnim, setLikeAnim] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const timeAgo = useMemo(() => {
    try {
      return formatDistanceToNow(new Date(post.createdAt), { addSuffix: true, locale: vi });
    } catch {
      return '';
    }
  }, [post.createdAt]);

  const isOwner = useMemo(() => user?.id === post.userId || user?.id === post.author?._id, [user, post]);

  const handleLike = useCallback(async () => {
    const next = !isLiked;
    setIsLiked(next);
    setLikesCount((n) => (next ? n + 1 : Math.max(0, n - 1)));
    setLikeAnim(true);
    setTimeout(() => setLikeAnim(false), 400);
    try {
      await dispatch(likePost(post.id ?? post._id)).unwrap();
    } catch {
      setIsLiked(!next);
      setLikesCount((n) => (next ? Math.max(0, n - 1) : n + 1));
    }
  }, [dispatch, post.id, post._id, isLiked]);

  const handleDelete = useCallback(async () => {
    if (window.confirm('Xóa bài viết này?')) {
      await dispatch(deletePost(post.id ?? post._id));
    }
    setShowMenu(false);
  }, [dispatch, post.id, post._id]);

  const handleCommentSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    await dispatch(commentOnPost({ postId: post.id ?? post._id, content: commentText.trim() }));
    setCommentText('');
    setShowComments(true);
  }, [dispatch, post.id, post._id, commentText]);

  const content = post.content || '';
  const isLong = content.length > 220;
  const displayContent = isLong && !expanded ? content.slice(0, 220) + '…' : content;

  const authorName = post.author
    ? `${post.author.firstName ?? ''} ${post.author.lastName ?? ''}`.trim()
    : post.authorName ?? 'Người dùng';
  const authorUsername = post.author?.username ?? post.authorUsername ?? 'user';
  const authorAvatar = post.author?.avatarUrl || post.avatarUrl || `https://i.pravatar.cc/150?img=${((post.userId ?? 7) % 60) + 1}`;
  const authorInitials = authorName.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <article className="bg-gradient-to-b from-white to-pink-50/30 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-pink-200 transition-all duration-300 overflow-hidden">
      {/* ── Header ── */}
      <div className="flex items-start justify-between p-5 pb-3">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-pink-100 flex-shrink-0">
            <img
              src={authorAvatar}
              alt={authorName}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white"
                 style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
              {authorInitials}
            </div>
          </div>
          <div>
            <button
              onClick={() => router.push(`/profile?id=${post.userId}`)}
              className="font-semibold text-gray-900 text-sm leading-tight hover:text-pink-600 transition-colors"
            >
              {authorName}
            </button>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-400">@{authorUsername}</span>
              <span className="text-gray-200">·</span>
              <span className="text-xs text-gray-400">{timeAgo}</span>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setShowMenu((v) => !v)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -4 }}
                transition={{ duration: 0.12 }}
                className="absolute right-0 mt-1 w-44 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-20"
              >
                <button
                  onClick={() => { setIsSaved(!isSaved); setShowMenu(false); }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Bookmark className="w-4 h-4" />
                  {isSaved ? 'Bỏ lưu' : 'Lưu bài viết'}
                </button>
                {isOwner && (
                  <>
                    <button
                      onClick={() => setShowMenu(false)}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <Edit3 className="w-4 h-4" />
                      Chỉnh sửa
                    </button>
                    <button
                      onClick={handleDelete}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                      Xóa bài viết
                    </button>
                  </>
                )}
                {!isOwner && (
                  <button
                    onClick={() => setShowMenu(false)}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Flag className="w-4 h-4" />
                    Báo cáo
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="px-5 pb-2">
        <p className="text-gray-800 text-sm leading-relaxed">
          {renderContent(displayContent)}
          {isLong && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="text-pink-500 font-medium ml-1 hover:underline"
            >
              {expanded ? 'Ẩn bớt' : 'Xem thêm'}
            </button>
          )}
        </p>

        {/* Media */}
        <MediaGrid urls={post.mediaUrls} />
      </div>

      {/* ── Stats ── */}
      <div className="px-5 py-2 border-t border-gray-50 flex items-center gap-3">
        <span className="text-xs text-gray-400">
          {likesCount > 0 && `${likesCount} lượt thích`}
          {likesCount > 0 && (post.commentsCount > 0) && ' · '}
          {post.commentsCount > 0 && `${post.commentsCount} bình luận`}
          {(likesCount > 0 || post.commentsCount > 0) && post.sharesCount > 0 && ' · '}
          {post.sharesCount > 0 && `${post.sharesCount} chia sẻ`}
        </span>
      </div>

      {/* ── Action buttons ── */}
      <div className="px-3 py-1.5 border-t border-gray-50 flex items-center justify-between">
        {/* Like */}
        <motion.button
          onClick={handleLike}
          animate={likeAnim ? { scale: [1, 1.4, 1] } : {}}
          transition={{ duration: 0.3 }}
          className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 active:scale-95 ${
            isLiked
              ? 'text-pink-500 bg-pink-50 hover:bg-pink-100'
              : 'text-gray-500 hover:bg-pink-50 hover:text-pink-500'
          }`}
        >
          <Heart className={`w-5 h-5 transition-all ${isLiked ? 'fill-pink-500 text-pink-500' : ''}`} />
          <span>{isLiked ? 'Đã thích' : 'Thích'}</span>
          {/* Particle tim tản ra khi like */}
          <AnimatePresence>
            {likeAnim && (
              <>
                {[
                  { x: -14, y: -18, d: 0 },
                  { x: 16, y: -14, d: 0.05 },
                  { x: 2, y: -26, d: 0.1 },
                ].map((p, pi) => (
                  <motion.span
                    key={pi}
                    className="absolute left-6 top-1 w-1.5 h-1.5 rounded-full pointer-events-none"
                    style={{ background: '#FF4081' }}
                    initial={{ opacity: 0.9, scale: 1, x: 0, y: 0 }}
                    animate={{ opacity: 0, scale: 0.2, x: p.x, y: p.y }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, delay: p.d, ease: 'easeOut' }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Comment */}
        <button
          onClick={() => setShowComments((v) => !v)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-500 hover:bg-blue-50 hover:text-blue-500 active:scale-95 transition-all duration-200"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Bình luận</span>
        </button>

        {/* Share */}
        <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-500 hover:bg-green-50 hover:text-green-600 active:scale-95 transition-all duration-200">
          <Share2 className="w-5 h-5" />
          <span>Chia sẻ</span>
        </button>

        {/* Save */}
        <button
          onClick={() => setIsSaved((v) => !v)}
          className={`flex items-center px-3 py-2 rounded-xl text-sm hover:bg-amber-50 active:scale-95 transition-all duration-200 ${
            isSaved ? 'text-amber-500 bg-amber-50' : 'text-gray-500 hover:text-amber-500'
          }`}
        >
          <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-amber-500' : ''}`} />
        </button>
      </div>

      {/* ── Comment input ── */}
      <div className="px-5 pb-4 pt-2 border-t border-gray-50">
        <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
          <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-pink-100">
            <img
              src={user?.avatarUrl || `https://i.pravatar.cc/150?img=10`}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white"
                 style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
              {user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : 'U'}
            </div>
          </div>
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Viết bình luận..."
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-pink-200 focus:border-pink-300 focus:shadow-[0_0_0_3px_rgba(233,30,99,0.10)] border border-transparent transition-all"
          />
          <button
            type="submit"
            disabled={!commentText.trim()}
            className="p-2 rounded-full disabled:opacity-30 hover:bg-pink-50 active:scale-90 transition-all"
            style={{ color: commentText.trim() ? '#E91E63' : '#9E9E9E' }}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* ── Comments section ── */}
      <AnimatePresence>
        {showComments && post.comments && post.comments.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-gray-50 px-5 pb-4 space-y-3 pt-3"
          >
            {post.comments.slice(0, 3).map((c, i) => (
              <div key={c.id ?? i} className="flex gap-2.5">
                <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-pink-100">
                  <img
                    src={c.author?.avatarUrl || `https://i.pravatar.cc/150?img=${i + 20}`}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 bg-gray-50 rounded-2xl px-3 py-2">
                  <p className="text-xs font-semibold text-gray-800">
                    {c.author ? `${c.author.firstName ?? ''} ${c.author.lastName ?? ''}`.trim() : 'Người dùng'}
                  </p>
                  <p className="text-sm text-gray-700 mt-0.5">{c.content}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};

export default PostCard;
