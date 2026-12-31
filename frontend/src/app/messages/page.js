'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Loader2, Send, MessageCircle, ArrowLeft } from 'lucide-react';
import Header from '../../components/layout/Header';
import { getCurrentUser } from '../../store/slices/authSlice';
import api from '../../services/api';

export default function MessagesPage() {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  const [conversations, setConversations] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [activeId, setActiveId] = useState(null);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (token && !user) dispatch(getCurrentUser());
  }, [token, user, dispatch]);

  // Load conversation list
  const loadConversations = useCallback(async () => {
    try {
      const res = await api.get('/messages/conversations');
      setConversations(res.data.conversations || []);
    } catch {
      // silent
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => { loadConversations(); }, [loadConversations]);

  // Poll conversation list mỗi 8s
  useEffect(() => {
    const iv = setInterval(loadConversations, 8000);
    return () => clearInterval(iv);
  }, [loadConversations]);

  // Load messages for active conversation
  const loadMessages = useCallback(async (convId) => {
    try {
      const res = await api.get(`/messages/conversations/${convId}`);
      setActiveConversation(res.data.conversation);
      setMessages(res.data.messages || []);
    } catch {
      // silent
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  useEffect(() => {
    if (activeId) {
      setLoadingMessages(true);
      loadMessages(activeId);
    }
  }, [activeId, loadMessages]);

  // Poll messages mỗi 4s khi đang mở hội thoại
  useEffect(() => {
    if (!activeId) return;
    const iv = setInterval(() => loadMessages(activeId), 4000);
    return () => clearInterval(iv);
  }, [activeId, loadMessages]);

  // Auto scroll xuống cuối
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || sending) return;
    setSending(true);
    try {
      const res = await api.post('/messages/send', {
        recipientId: activeConversation?.partner?.id,
        content: input.trim(),
      });
      setInput('');
      // Thêm tin vào cuối + refresh list
      setMessages((prev) => [...prev, res.data.data]);
      loadConversations();
    } catch {
      // toast handled by interceptor
    } finally {
      setSending(false);
    }
  };

  const myAvatar = user?.avatarUrl || `https://i.pravatar.cc/150?img=10`;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="pt-16 max-w-5xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-3 gap-4 mt-6">

          {/* ── Conversation list ── */}
          <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden ${activeId ? 'hidden lg:block' : ''}`}>
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-pink-500" />
              <h2 className="font-bold text-gray-900">Tin nhắn</h2>
            </div>
            <div className="max-h-[70vh] overflow-y-auto scrollbar-thin">
              {loadingList ? (
                <div className="p-6 flex justify-center">
                  <Loader2 className="w-6 h-6 text-pink-500 animate-spin" />
                </div>
              ) : conversations.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center animate-float"
                       style={{ background: 'linear-gradient(135deg,#FCE4EC,#F3E5F5)' }}>
                    <span className="text-3xl" role="img" aria-label="Tin nhắn">💬</span>
                  </div>
                  <p className="text-gray-500 text-sm font-medium mb-1">Chưa có cuộc trò chuyện nào</p>
                  <p className="text-gray-400 text-xs">Tìm kiếm bạn bè và bắt đầu trò chuyện thôi!</p>
                </div>
              ) : (
                conversations.map((c) => {
                  const isActive = c.id === activeId;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setActiveId(c.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all ${
                        isActive ? 'bg-gradient-to-r from-pink-50 to-transparent' : 'hover:bg-gray-50 hover:translate-x-0.5'
                      }`}
                    >
                      <div className="relative w-11 h-11 rounded-full overflow-hidden border border-pink-100 flex-shrink-0">
                        <img
                          src={c.partner?.avatarUrl || `https://i.pravatar.cc/150?img=12`}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                        {c.partner?.isOnline && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-gray-900 text-sm truncate">
                          {c.partner ? `${c.partner.firstName ?? ''} ${c.partner.lastName ?? ''}`.trim() : 'Người dùng'}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {c.lastMessage || 'Chưa có tin nhắn'}
                        </p>
                      </div>
                      {c.lastMessageAt && (
                        <span className="text-[11px] text-gray-300 flex-shrink-0">
                          {formatDistanceToNow(new Date(c.lastMessageAt), { locale: vi }).replace(' kho\u0309c', '')}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* ── Chat panel ── */}
          <div className={`lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col ${activeId ? '' : 'hidden lg:flex'} min-h-[70vh]`}>
            {!activeId ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3">
                <div className="w-20 h-20 rounded-full flex items-center justify-center animate-float"
                     style={{ background: 'linear-gradient(135deg,#FCE4EC,#F3E5F5)' }}>
                  <MessageCircle className="w-9 h-9 text-pink-400" />
                </div>
                <p className="text-sm text-gray-500 font-medium">Chọn một cuộc trò chuyện để bắt đầu</p>
                <p className="text-xs text-gray-400">Tin nhắn được đồng bộ theo thời gian thực</p>
              </div>
            ) : (
              <>
                {/* Partner header */}
                <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-3">
                  <button className="lg:hidden btn-icon" onClick={() => setActiveId(null)}>
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-pink-100">
                    <img
                      src={activeConversation?.partner?.avatarUrl || `https://i.pravatar.cc/150?img=12`}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      {activeConversation?.partner
                        ? `${activeConversation.partner.firstName ?? ''} ${activeConversation.partner.lastName ?? ''}`.trim()
                        : '...'}
                    </p>
                    <p className="text-xs text-green-500">
                      {activeConversation?.partner?.isOnline ? 'Đang hoạt động' : 'Ngoại tuyến'}
                    </p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4 space-y-3">
                  {loadingMessages && messages.length === 0 ? (
                    <div className="flex justify-center py-10">
                      <Loader2 className="w-6 h-6 text-pink-500 animate-spin" />
                    </div>
                  ) : (
                    messages.map((m, i) => {
                      const isMine = m.senderId === user?.id;
                      return (
                        <motion.div
                          key={m.id ?? i}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                        >
                          {!isMine && (
                            <div className="w-8 h-8 rounded-full overflow-hidden border border-pink-100 mr-2 flex-shrink-0 self-end">
                              <img
                                src={m.sender?.avatarUrl || `https://i.pravatar.cc/150?img=12`}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${
                            isMine ? 'text-white rounded-br-md shadow-[0_4px_14px_rgba(233,30,99,0.25)]' : 'bg-gray-100 text-gray-800 rounded-bl-md'
                          }`}
                          style={isMine ? { background: 'linear-gradient(135deg,#E91E63,#FF4081)' } : {}}>
                            {m.content}
                          </div>
                        </motion.div>
                      );
                    })
                  )}
                  <div ref={bottomRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSend} className="px-4 py-3 border-t border-gray-100 flex items-center gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Nhập tin nhắn..."
                    className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-pink-200 focus:border-pink-300 focus:shadow-[0_0_0_3px_rgba(233,30,99,0.10)] border border-transparent transition-all"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || sending}
                    className="btn-primary-glow p-2.5 rounded-full disabled:opacity-40 flex-shrink-0"
                  >
                    {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
