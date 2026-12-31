'use client';

import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Heart, MessageCircle, MapPin, Calendar, Link as LinkIcon, Loader2, UserPlus, UserCheck } from 'lucide-react';
import Header from '../layout/Header';
import PostCard from '../post/PostCard';
import { getCurrentUser } from '../../store/slices/authSlice';
import { fetchUserPosts } from '../../store/slices/postsSlice';
import { getUserProfile, followUser, unfollowUser } from '../../store/slices/usersSlice';

export default function ProfileClient() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();

  const { user: currentUser, token } = useSelector((state) => state.auth);
  const { currentProfile, profileLoading } = useSelector((state) => state.users);
  const { profilePosts, profilePostsUserId, loading: postsLoading } = useSelector((state) => state.posts);

  const targetId = searchParams.get('id') || currentUser?.id;
  const isOwnProfile = targetId === currentUser?.id;

  useEffect(() => {
    if (token && !currentUser) dispatch(getCurrentUser());
  }, [token, currentUser, dispatch]);

  useEffect(() => {
    if (targetId) {
      dispatch(getUserProfile(targetId));
      dispatch(fetchUserPosts({ userId: targetId, page: 1, limit: 10 }));
    }
  }, [targetId, dispatch]);

  const handleFollowToggle = async () => {
    if (!currentProfile) return;
    if (currentProfile.isFollowing) {
      await dispatch(unfollowUser(currentProfile.id));
    } else {
      await dispatch(followUser(currentProfile.id));
    }
    // Refresh để lấy số liệu mới nhất
    dispatch(getUserProfile(currentProfile.id));
  };

  const profile = isOwnProfile ? currentUser : currentProfile;
  const loading = isOwnProfile ? !currentUser : profileLoading;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="pt-24 max-w-4xl mx-auto px-4 flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-pink-500 animate-spin" />
        </div>
      </div>
    );
  }

  const fullName = `${profile?.firstName ?? ''} ${profile?.lastName ?? ''}`.trim();
  const avatarSrc = profile?.avatarUrl || `https://i.pravatar.cc/150?img=10`;
  const initials = fullName.slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="pt-16 max-w-4xl mx-auto px-4 pb-16">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          {/* Cover */}
          <div className="h-48 rounded-t-2xl"
               style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }} />

          {/* Profile card */}
          <div className="bg-white rounded-b-2xl border border-t-0 border-gray-100 shadow-sm px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-16">
              <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
                <img src={avatarSrc} alt={fullName} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 pt-4 sm:pb-2">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-gray-900">{fullName}</h1>
                  {profile?.isVerified && (
                    <span className="text-pink-500 font-bold">✓</span>
                  )}
                </div>
                <p className="text-gray-400">@{profile?.username}</p>
              </div>

              {!isOwnProfile && currentProfile && (
                <button
                  onClick={handleFollowToggle}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    currentProfile.isFollowing
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : 'text-white'
                  }`}
                  style={!currentProfile.isFollowing ? { background: 'linear-gradient(135deg,#E91E63,#FF4081)' } : {}}
                >
                  {currentProfile.isFollowing ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                  {currentProfile.isFollowing ? 'Đang theo dõi' : 'Theo dõi'}
                </button>
              )}
            </div>

            {profile?.bio && <p className="text-gray-700 mt-4 max-w-xl">{profile.bio}</p>}

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500">
              {profile?.location && (
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{profile.location}</span>
              )}
              {profile?.website && (
                <a href={profile.website} target="_blank" rel="noreferrer"
                   className="flex items-center gap-1 text-pink-500 hover:underline">
                  <LinkIcon className="w-4 h-4" />{profile.website}
                </a>
              )}
              {profile?.createdAt && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Tham gia {formatDistanceToNow(new Date(profile.createdAt), { addSuffix: true, locale: vi })}
                </span>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-5 pt-4 border-t border-gray-100">
              <div>
                <span className="font-bold text-gray-900">{profile?.postsCount ?? 0}</span>
                <span className="text-gray-400 text-sm ml-1.5">bài viết</span>
              </div>
              <div>
                <span className="font-bold text-gray-900">{profile?.followersCount ?? 0}</span>
                <span className="text-gray-400 text-sm ml-1.5">người theo dõi</span>
              </div>
              <div>
                <span className="font-bold text-gray-900">{profile?.followingCount ?? 0}</span>
                <span className="text-gray-400 text-sm ml-1.5">đang theo dõi</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Posts */}
        <h2 className="text-lg font-bold text-gray-900 mt-8 mb-4">Bài viết</h2>

        {postsLoading && profilePostsUserId === targetId && profilePosts.length === 0 ? (
          <div className="flex justify-center py-10">
            <Loader2 className="w-6 h-6 text-pink-500 animate-spin" />
          </div>
        ) : profilePostsUserId === targetId && profilePosts.length > 0 ? (
          <div className="space-y-4">
            {profilePosts.map((post, i) => (
              <PostCard key={post.id ?? i} post={post} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center">
            <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center bg-pink-50">
              <Heart className="w-7 h-7 text-pink-400" />
            </div>
            <p className="text-gray-500">Chưa có bài viết nào</p>
          </div>
        )}
      </div>
    </div>
  );
}
