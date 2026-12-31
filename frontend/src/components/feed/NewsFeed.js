'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import PostCreate from '../post/PostCreate';
import PostCard from '../post/PostCard';
import { fetchPosts } from '../../store/slices/postsSlice';

/* ── Skeleton ── */
const PostSkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-100 p-5">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-11 h-11 rounded-full shimmer" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 shimmer rounded w-1/3" />
        <div className="h-3 shimmer rounded w-1/5" />
      </div>
    </div>
    <div className="space-y-2 mb-4">
      <div className="h-3.5 shimmer rounded w-full" />
      <div className="h-3.5 shimmer rounded w-4/5" />
    </div>
    <div className="h-44 shimmer rounded-xl" />
  </div>
);

const NewsFeed = () => {
  const dispatch = useDispatch();
  const { posts, loading, hasMore, page } = useSelector((state) => state.posts);
  const sentinelRef = useRef(null);

  // Initial load
  useEffect(() => {
    if (posts.length === 0 && !loading) {
      dispatch(fetchPosts({ page: 1, limit: 10 }));
    }
  }, [dispatch]);

  // Infinite scroll via IntersectionObserver
  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      dispatch(fetchPosts({ page: page + 1, limit: 10 }));
    }
  }, [dispatch, loading, hasMore, page]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) loadMore(); },
      { rootMargin: '200px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [loadMore]);

  return (
    <div className="space-y-4">
      <PostCreate />

      {/* Posts */}
      {posts.map((post, idx) => (
        <motion.div
          key={post.id ?? post._id ?? idx}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: Math.min(idx * 0.05, 0.3) }}
        >
          <PostCard post={post} />
        </motion.div>
      ))}

      {/* Loading more skeletons */}
      {loading && posts.length > 0 && (
        <div className="space-y-4">
          <PostSkeleton />
          <PostSkeleton />
        </div>
      )}

      {/* Sentinel */}
      {hasMore && <div ref={sentinelRef} className="h-4" />}

      {/* End of feed */}
      {!hasMore && posts.length > 0 && (
        <div className="text-center py-8">
          <div className="inline-flex items-center gap-2 text-pink-600 text-sm bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-100 rounded-full px-5 py-2">
            <span>🎉</span>
            Bạn đã xem hết tất cả bài viết
          </div>
        </div>
      )}

      {/* Empty state */}
      {!loading && posts.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
               style={{ background: 'linear-gradient(135deg,#F8BBD9,#E1BEE7)' }}>
            <span className="text-3xl">📝</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Chưa có bài viết nào</h3>
          <p className="text-gray-400 text-sm">Hãy là người đầu tiên chia sẻ điều gì đó!</p>
        </div>
      )}
    </div>
  );
};

export default NewsFeed;
