'use client';

import { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { Loader2, Save, Camera, Image as ImageIcon } from 'lucide-react';
import Header from '../../components/layout/Header';
import { getCurrentUser, updateUser } from '../../store/slices/authSlice';
import { updateProfile } from '../../store/slices/usersSlice';
import api from '../../services/api';
import { toast } from 'react-hot-toast';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ firstName: '', lastName: '', bio: '', location: '', website: '' });
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const avatarRef = useRef(null);
  const coverRef = useRef(null);

  useEffect(() => {
    if (token && !user) dispatch(getCurrentUser());
  }, [token, user, dispatch]);

  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName ?? '',
        lastName: user.lastName ?? '',
        bio: user.bio ?? '',
        location: user.location ?? '',
        website: user.website ?? '',
      });
    }
  }, [user]);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await dispatch(updateProfile(form)).unwrap();
      if (res?.user) dispatch(updateUser(res.user));
    } catch {
      // toast đã xử lý trong slice
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const fd = new FormData();
      fd.append('avatar', file);
      const res = await api.post('/upload/avatar', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (res.data?.avatarUrl) {
        dispatch(updateUser({ avatarUrl: res.data.avatarUrl }));
        toast.success('Cập nhật ảnh đại diện thành công');
      }
    } catch {
      // interceptor toast
    } finally {
      setUploadingAvatar(false);
      e.target.value = '';
    }
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const fd = new FormData();
      fd.append('cover', file);
      const res = await api.post('/upload/cover', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (res.data?.coverUrl) {
        dispatch(updateUser({ coverUrl: res.data.coverUrl }));
        toast.success('Cập nhật ảnh bìa thành công');
      }
    } catch {
      // interceptor toast
    } finally {
      setUploadingCover(false);
      e.target.value = '';
    }
  };

  const avatarSrc = user?.avatarUrl || `https://i.pravatar.cc/150?img=10`;
  const cover = user?.coverUrl;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="pt-16 max-w-2xl mx-auto px-4 pb-16">
        <h1 className="text-2xl font-bold text-gray-900 mt-8 mb-6">Cài đặt</h1>

        {/* Media uploads */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4"
        >
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Camera className="w-5 h-5 text-pink-500" /> Ảnh đại diện & bìa
          </h2>

          <div className="flex items-center gap-5">
            <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-pink-100 group cursor-pointer flex-shrink-0"
                 onClick={() => avatarRef.current?.click()}>
              <img src={avatarSrc} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                {uploadingAvatar ? <Loader2 className="w-6 h-6 text-white animate-spin" /> : <Camera className="w-6 h-6 text-white" />}
              </div>
              <input ref={avatarRef} type="file" accept="image/*" hidden onChange={handleAvatarUpload} />
            </div>

            <button
              onClick={() => coverRef.current?.click()}
              className="flex-1 rounded-2xl border-2 border-dashed border-pink-200 py-6 flex flex-col items-center gap-2 text-pink-500 hover:border-pink-400 hover:bg-pink-50 transition-colors"
            >
              {uploadingCover ? <Loader2 className="w-6 h-6 animate-spin" /> : <ImageIcon className="w-6 h-6" />}
              <span className="text-sm font-medium">Đổi ảnh bìa</span>
            </button>
            <input ref={coverRef} type="file" accept="image/*" hidden onChange={handleCoverUpload} />
          </div>
        </motion.div>

        {/* Profile form */}
        <motion.form
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4"
        >
          <h2 className="font-semibold text-gray-900">Thông tin cá nhân</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">Họ</label>
              <input name="firstName" value={form.firstName} onChange={handleChange}
                     className="input-primary" placeholder="Họ" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">Tên</label>
              <input name="lastName" value={form.lastName} onChange={handleChange}
                     className="input-primary" placeholder="Tên" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">Giới thiệu</label>
            <textarea name="bio" value={form.bio} onChange={handleChange} rows={4}
                      className="input-primary resize-none" placeholder="Viết vài dòng về bạn..." />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">Địa điểm</label>
              <input name="location" value={form.location} onChange={handleChange}
                     className="input-primary" placeholder="Bạn sống ở đâu?" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">Website</label>
              <input name="website" value={form.website} onChange={handleChange}
                     className="input-primary" placeholder="https://..." />
            </div>
          </div>

          <div className="pt-2">
            <button type="submit" disabled={saving}
                    className="btn-primary flex items-center gap-2 disabled:opacity-50">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
