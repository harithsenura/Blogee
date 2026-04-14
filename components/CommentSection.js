'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Send, Trash2, ThumbsUp, ChevronDown } from 'lucide-react';

function generateAvatar(name) {
  const colors = ['6C63FF', 'FF6B35', '00B4D8', '00FF88', 'FF4D6D', 'FFB347'];
  const idx = name.charCodeAt(0) % colors.length;
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  return { color: colors[idx], initials };
}

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const storageKey = `comments_${postId}`;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      setComments(saved);
    } catch {
      setComments([]);
    }
  }, [storageKey]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    setSubmitting(true);
    setTimeout(() => {
      const newComment = {
        id: Date.now().toString(),
        name: name.trim(),
        text: text.trim(),
        date: new Date().toISOString(),
        likes: 0,
        likedByMe: false,
      };
      const updated = [newComment, ...comments];
      setComments(updated);
      localStorage.setItem(storageKey, JSON.stringify(updated));
      setName('');
      setText('');
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }, 600);
  };

  const handleDelete = (id) => {
    const updated = comments.filter(c => c.id !== id);
    setComments(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const handleLikeComment = (id) => {
    const updated = comments.map(c => {
      if (c.id !== id) return c;
      return { ...c, likes: c.likedByMe ? c.likes - 1 : c.likes + 1, likedByMe: !c.likedByMe };
    });
    setComments(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const formatCommentDate = (iso) => {
    const d = new Date(iso);
    const now = new Date();
    const diff = Math.floor((now - d) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const displayComments = showAll ? comments : comments.slice(0, 5);

  return (
    <section id="comments" className="mt-16 pt-12 border-t border-white/[0.06]">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-electric/15 border border-electric/20">
          <MessageCircle className="w-5 h-5 text-electric" />
        </div>
        <h3 className="font-display text-2xl font-bold">
          Discussion
          {comments.length > 0 && (
            <span className="ml-2 text-lg text-white/30">({comments.length})</span>
          )}
        </h3>
      </div>

      {/* Comment form */}
      <div className="glass-card rounded-2xl border border-white/[0.08] p-6 mb-8">
        <h4 className="text-sm font-semibold text-white/60 mb-4 uppercase tracking-wider">Leave a Comment</h4>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={e => setName(e.target.value)}
            maxLength={60}
            required
            className="w-full bg-white/[0.04] border border-white/[0.08] focus:border-electric/50 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm outline-none transition-colors duration-200"
          />
          <textarea
            placeholder="Share your thoughts..."
            value={text}
            onChange={e => setText(e.target.value)}
            maxLength={1000}
            required
            rows={4}
            className="w-full bg-white/[0.04] border border-white/[0.08] focus:border-electric/50 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm outline-none transition-colors duration-200 resize-none"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/25">{text.length}/1000</span>
            <button
              type="submit"
              disabled={submitting || !name.trim() || !text.trim()}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                submitted
                  ? 'bg-neon/20 text-neon border border-neon/30'
                  : submitting
                  ? 'bg-electric/50 text-white cursor-wait'
                  : 'bg-electric hover:bg-electric-light text-white shadow-lg shadow-electric/25 hover:shadow-electric/40 disabled:opacity-50 disabled:cursor-not-allowed'
              }`}
            >
              {submitted ? (
                <>✓ Posted!</>
              ) : submitting ? (
                <>Posting...</>
              ) : (
                <><Send className="w-4 h-4" /> Post Comment</>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Comments list */}
      {comments.length === 0 ? (
        <div className="text-center py-12 glass-card rounded-2xl border border-white/[0.06]">
          <MessageCircle className="w-10 h-10 text-white/10 mx-auto mb-3" />
          <p className="text-white/30 text-sm">No comments yet. Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayComments.map(comment => {
            const avatar = generateAvatar(comment.name);
            return (
              <div key={comment.id} className="glass-card rounded-2xl border border-white/[0.06] p-5 group">
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ background: `#${avatar.color}30`, border: `1px solid #${avatar.color}40`, color: `#${avatar.color}` }}
                  >
                    {avatar.initials}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white/90">{comment.name}</span>
                        <span className="text-xs text-white/30">{formatCommentDate(comment.date)}</span>
                      </div>
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200"
                        aria-label="Delete comment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed mb-3">{comment.text}</p>
                    <button
                      onClick={() => handleLikeComment(comment.id)}
                      className={`flex items-center gap-1.5 text-xs transition-all duration-200 ${
                        comment.likedByMe ? 'text-electric' : 'text-white/30 hover:text-electric'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${comment.likedByMe ? 'fill-electric' : ''}`} />
                      <span>{comment.likes > 0 ? comment.likes : 'Like'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {comments.length > 5 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="w-full py-3 glass-card rounded-xl border border-white/[0.06] hover:border-electric/30 text-white/40 hover:text-white text-sm transition-all duration-200 flex items-center justify-center gap-2"
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
              {showAll ? 'Show less' : `Show ${comments.length - 5} more comments`}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
