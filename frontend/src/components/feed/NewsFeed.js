'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import PostCreate from '../post/PostCreate';
import PostCard from '../post/PostCard';
import LoadingSpinner from '../common/LoadingSpinner';
import { fetchPosts } from '../../store/slices/postsSlice';

const NewsFeed = () => {
  const dispatch = useDispatch();
  const { posts, loading, hasMore, page } = useSelector((state) => state.posts);
  const [loadingMore, setLoadingMore] = useState(false);

  // Intersection observer for infinite scroll
  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: '100px',
  });

  // Load initial posts
  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts({ page: 1, limit: 10 }));
    }
  }, [dispatch, posts.length]);

  // Load more posts when scrolling to bottom
  useEffect(() => {
    if (inView && hasMore && !loading && !loadingMore) {
      setLoadingMore(true);
      dispatch(fetchPosts({ page: page + 1, limit: 10 }))
        .finally(() => setLoadingMore(false));
    }
  }, [inView, hasMore, loading, loadingMore, dispatch, page]);

  if (loading && posts.length === 0) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Post Creation */}
      <PostCreate />

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <PostCard post={post} />
          </motion.div>
        ))}

        {/* Loading more indicator */}
        {loadingMore && (
          <div className="flex justify-center py-4">
            <LoadingSpinner />
          </div>
        )}

        {/* Infinite scroll trigger */}
        {hasMore && (
          <div ref={ref} className="h-10" />
        )}

        {/* No more posts message */}
        {!hasMore && posts.length > 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">
              Bạn đã xem hết tất cả bài viết mới
            </p>
          </div>
        )}

        {/* Empty state */}
        {!loading && posts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gradient-soft rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📝</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Chưa có bài viết nào
            </h3>
            <p className="text-gray-500 mb-4">
              Hãy là người đầu tiên chia sẻ điều gì đó thú vị!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsFeed;