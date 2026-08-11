import React, { useState } from 'react';
import { BlogPost } from '../types';
import { X, Heart, Share2, Tag, Calendar, Clock, BookOpen, ThumbsUp, Send, User } from 'lucide-react';

interface BlogDetailModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onSelectProduceInquiry: (produceName: string) => void;
}

export const BlogDetailModal: React.FC<BlogDetailModalProps> = ({
  post,
  onClose,
  onSelectProduceInquiry,
}) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post?.likes || 0);
  const [comments, setComments] = useState<Array<{ name: string; text: string; date: string }>>([
    {
      name: '김성민 농부 (경북 영천)',
      text: '수석 경매사님의 솔직하고 깊이 있는 산지 방문 취재 감사합니다. 더 맛있는 샤인머스캣을 재배하겠습니다!',
      date: '2026. 08. 09',
    },
    {
      name: '이현우 중도매인',
      text: '동화청과 매거진 덕분에 산지 상황을 수월하게 이해하고 경매에 참여할 수 있네요. 유익한 정보입니다.',
      date: '2026. 08. 08',
    },
  ]);
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');

  if (!post) return null;

  const handleLike = () => {
    if (!liked) {
      setLiked(true);
      setLikeCount((prev) => prev + 1);
    } else {
      setLiked(false);
      setLikeCount((prev) => prev - 1);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    setComments([
      ...comments,
      {
        name: newCommentName.trim() || '익명의 방문자',
        text: newCommentText.trim(),
        date: '방금 전',
      },
    ]);
    setNewCommentName('');
    setNewCommentText('');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('매거진 기사 링크가 클립보드에 복사되었습니다.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
      <div className="relative w-full max-w-4xl bg-[#FCFBF7] shadow-2xl border border-[#E5E2D9] overflow-hidden max-h-[92vh] flex flex-col">
        {/* Top Sticky Header */}
        <div className="p-4 bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-between border-b border-[#2D5A27]">
          <div className="flex items-center gap-3 text-xs">
            <span className="bg-[#FCFBF7] text-[#2D5A27] font-semibold px-3 py-0.5 rounded-full text-[10px] uppercase tracking-wider">
              {post.categoryName}
            </span>
            <span className="text-[#FCFBF7] font-serif-kr italic truncate max-w-xs">{post.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-1.5 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-[#FCFBF7]"
              title="공유하기"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-[#FCFBF7]"
              title="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Article Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 bg-[#FCFBF7]">
          {/* Main Title & Meta Header */}
          <div className="space-y-4 border-b border-[#E5E2D9] pb-6">
            <h1 className="font-serif-kr text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] leading-tight italic">
              {post.title}
            </h1>
            <p className="text-sm font-sans text-[#2D5A27] uppercase tracking-wider font-semibold">{post.subtitle}</p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-[#8C887D]">
              {/* Author Card */}
              <div className="flex items-center gap-3">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#E5E2D9]"
                />
                <div>
                  <span className="font-bold text-[#1A1A1A] block">{post.author.name}</span>
                  <span className="text-[10px] text-[#8C887D] uppercase tracking-wider">{post.author.role}</span>
                </div>
              </div>

              {/* Date & Read time */}
              <div className="flex items-center gap-4 text-[11px] font-sans uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#2D5A27]" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#2D5A27]" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>

          {/* Cover Hero Image */}
          <div className="relative aspect-[16/9] overflow-hidden bg-[#F2F0EB]">
            <img
              src={post.coverImage}
              alt={post.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Formatted Article Content */}
          <div className="space-y-6 text-xs sm:text-sm text-[#3A3731] leading-relaxed font-sans font-light">
            {post.content.map((paragraph, idx) => (
              <p key={idx} className="first-letter:text-3xl first-letter:font-serif-kr first-letter:font-bold first-letter:text-[#2D5A27] first-letter:mr-1">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-4 border-t border-[#E5E2D9] flex flex-wrap items-center gap-2 font-sans">
            <Tag className="w-4 h-4 text-[#2D5A27]" />
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs bg-[#F2F0EB] text-[#2D5A27] px-3 py-1 rounded-full font-medium border border-[#E5E2D9]"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Like & Reaction Box */}
          <div className="bg-[#F2F0EB] p-6 border border-[#E5E2D9] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h4 className="font-serif-kr font-bold text-base text-[#1A1A1A] italic">
                이 기사가 도움이 되셨나요?
              </h4>
              <p className="text-xs text-[#6B6658] font-sans mt-0.5">
                동화청과 농경 매거진을 응원해 주세요.
              </p>
            </div>
            <button
              onClick={handleLike}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-sans uppercase tracking-wider transition-all cursor-pointer shadow-xs ${
                liked
                  ? 'bg-rose-600 text-white'
                  : 'bg-[#2D5A27] text-[#FCFBF7] hover:bg-[#23481f]'
              }`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
              <span>좋아요 {likeCount}</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="space-y-4 pt-4 border-t border-[#E5E2D9]">
            <h4 className="font-serif-kr font-bold text-lg text-[#1A1A1A] flex items-center gap-2 italic">
              <BookOpen className="w-5 h-5 text-[#2D5A27]" /> 독자 의견 및 질문 ({comments.length})
            </h4>

            {/* Comment List */}
            <div className="space-y-3">
              {comments.map((c, idx) => (
                <div key={idx} className="bg-white p-4 border border-[#E5E2D9] space-y-1 font-sans">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1A1A1A]">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#2D5A27]" />
                      {c.name}
                    </span>
                    <span className="text-[10px] text-[#8C887D] font-normal uppercase">{c.date}</span>
                  </div>
                  <p className="text-xs text-[#6B6658] leading-relaxed pt-1">{c.text}</p>
                </div>
              ))}
            </div>

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="bg-white p-4 border border-[#E5E2D9] space-y-3 font-sans">
              <span className="text-xs font-bold text-[#1A1A1A] block uppercase tracking-wider">의견 남기기</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="이름/직함 (선택)"
                  value={newCommentName}
                  onChange={(e) => setNewCommentName(e.target.value)}
                  className="px-3 py-2 bg-[#FCFBF7] border border-[#E5E2D9] text-xs focus:outline-none focus:border-[#2D5A27]"
                />
                <input
                  type="text"
                  placeholder="의견을 입력해 주세요..."
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  className="sm:col-span-2 px-3 py-2 bg-[#FCFBF7] border border-[#E5E2D9] text-xs focus:outline-none focus:border-[#2D5A27]"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#2D5A27] hover:bg-[#23481f] text-white text-xs font-sans uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                >
                  <Send className="w-3 h-3 text-white" />
                  <span>댓글 등록</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="p-4 bg-[#F2F0EB] border-t border-[#E5E2D9] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] font-sans uppercase tracking-wider text-xs rounded-full transition-colors cursor-pointer"
          >
            기사 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
