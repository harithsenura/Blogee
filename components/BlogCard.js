'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, MessageCircle, Share2, Clock, ArrowUpRight, Bookmark } from 'lucide-react';
import { formatDate, categoryColors } from '@/lib/data';

export default function BlogCard({ post, index = 0 }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 200) + 20);
  const [bookmarked, setBookmarked] = useState(false);
  const [commentCount] = useState(Math.floor(Math.random() * 30) + 5);
  const [shareAnimating, setShareAnimating] = useState(false);

  const colors = categoryColors[post.category] || { bg: 'bg-electric/20', text: 'text-electric-light', border: 'border-electric/30' };

  useEffect(() => {
    const savedLike = localStorage.getItem(`like_${post.id}`);
    const savedBookmark = localStorage.getItem(`bookmark_${post.id}`);
    const savedCount = localStorage.getItem(`likeCount_${post.id}`);
    if (savedLike) setLiked(true);
    if (savedBookmark) setBookmarked(true);
    if (savedCount) setLikeCount(parseInt(savedCount));
  }, [post.id]);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const newLiked = !liked;
    const newCount = newLiked ? likeCount + 1 : likeCount - 1;
    setLiked(newLiked);
    setLikeCount(newCount);
    if (newLiked) localStorage.setItem(`like_${post.id}`, '1');
    else localStorage.removeItem(`like_${post.id}`);
    localStorage.setItem(`likeCount_${post.id}`, newCount.toString());
  };

  const handleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const newVal = !bookmarked;
    setBookmarked(newVal);
    if (newVal) localStorage.setItem(`bookmark_${post.id}`, '1');
    else localStorage.removeItem(`bookmark_${post.id}`);
  };

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/blog/${post.slug}`;
    if (navigator.share) {
      navigator.share({ title: post.title, url });
    } else {
      navigator.clipboard.writeText(url);
      setShareAnimating(true);
      setTimeout(() => setShareAnimating(false), 2000);
    }
  };

  return (
    <article className="group blog-card h-full" data-card-index={index}>
      <Link href={`/blog/${post.slug}`} className="block h-full">
        <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col border border-white/[0.06] hover:border-electric/25 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-electric/10">
          {/* Image */}
          <div className="relative h-52 overflow-hidden flex-shrink-0">
            <img
              src={post.images[0]}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/20 to-transparent" />

            {/* Category badge */}
            <div className="absolute top-3 left-3">
              <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold ${colors.bg} ${colors.text} border ${colors.border} backdrop-blur-sm`}>
                {post.category}
              </span>
            </div>

            {/* Bookmark button */}
            <button
              onClick={handleBookmark}
              className="absolute top-3 right-3 p-2 rounded-lg glass-card border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:border-electric/40"
              aria-label="Bookmark"
            >
              <Bookmark 
                className={`w-3.5 h-3.5 transition-colors ${bookmarked ? 'text-electric fill-electric' : 'text-white/60'}`} 
              />
            </button>
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-1">
            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {post.tags.slice(0, 2).map(tag => (
                <span
                  key={tag}
                  className="tag-badge px-2 py-0.5 rounded-md text-xs text-white/40 border border-white/[0.08] transition-all duration-200"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="font-display font-bold text-base leading-snug text-white/90 group-hover:text-white line-clamp-2 mb-2 flex-1 transition-colors">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-sm text-white/40 line-clamp-2 mb-4 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Author row */}
            <div className="flex items-center gap-2 mb-4">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-7 h-7 rounded-full object-cover border border-white/10"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white/70 truncate">{post.author.name}</p>
                <p className="text-xs text-white/30">{formatDate(post.publishedAt)}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-white/30 flex-shrink-0">
                <Clock className="w-3 h-3" />
                {post.readTime}m
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-3">
                {/* Like */}
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-1.5 text-xs transition-all duration-200 ${
                    liked ? 'text-red-400' : 'text-white/40 hover:text-red-400'
                  }`}
                  aria-label="Like"
                >
                  <Heart
                    className={`w-4 h-4 transition-all duration-200 ${liked ? 'fill-red-400 scale-110' : ''}`}
                  />
                  <span className="font-medium">{likeCount}</span>
                </button>

                {/* Comment */}
                <Link
                  href={`/blog/${post.slug}#comments`}
                  className="flex items-center gap-1.5 text-xs text-white/40 hover:text-electric-light transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="font-medium">{commentCount}</span>
                </Link>

                {/* Share */}
                <button
                  onClick={handleShare}
                  className={`flex items-center gap-1.5 text-xs transition-all duration-200 ${
                    shareAnimating ? 'text-neon' : 'text-white/40 hover:text-white'
                  }`}
                  aria-label="Share"
                >
                  <Share2 className="w-4 h-4" />
                  {shareAnimating && <span className="font-medium">Copied!</span>}
                </button>
              </div>

              {/* Read more arrow */}
              <div className="flex items-center gap-1 text-xs text-electric/60 group-hover:text-electric transition-colors font-medium">
                Read
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
