import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/mockData';
import { BlogPost, CategoryType } from '../types';
import { BlogDetailModal } from './BlogDetailModal';
import { BookOpen, Search, Clock, Calendar, ArrowRight, Heart, Tag, Sparkles } from 'lucide-react';

interface BlogSectionProps {
  onSelectProduceInquiry: (produceName: string) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onSelectProduceInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const categories: { id: CategoryType; label: string }[] = [
    { id: 'ALL', label: '전체 매거진' },
    { id: 'FARM', label: '🍇 산지 탐방기' },
    { id: 'RECIPE', label: '🍓 제철 & 보관법' },
    { id: 'REPORT', label: '📊 경매사 리포트' },
    { id: 'HEALTH', label: '🥑 건강 & 영양' },
  ];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'ALL' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  return (
    <section id="blog-section" className="py-16 sm:py-24 bg-[#FCFBF7] text-[#1A1A1A] border-t border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-sans font-semibold text-[#2D5A27] bg-[#F2F0EB] px-3.5 py-1 rounded-full tracking-[0.2em] uppercase border border-[#E5E2D9]">
              <BookOpen className="w-3.5 h-3.5 text-[#2D5A27]" />
              <span>DONGHWA STORY MAGAZINE & BLOG</span>
            </div>
            <h2 className="font-serif-kr text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] italic">
              Inside Donghwa — 스토리 매거진
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#6B6658] font-light max-w-2xl leading-relaxed">
              명품 산지 농가의 땀방울, 수석 경매사의 시장 직송 리포트, 맛있는 제철 이야기를 모은 동화 아카이브.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C887D]" />
            <input
              type="text"
              placeholder="블로그 기사, 태그 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E5E2D9] rounded-full text-xs font-sans focus:outline-none focus:border-[#2D5A27]"
            />
          </div>
        </div>

        {/* Category Filters Pill Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none font-sans text-xs uppercase tracking-wider">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`blog-cat-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full transition-all text-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#2D5A27] text-[#FCFBF7] shadow-xs'
                  : 'bg-[#F2F0EB] text-[#6B6658] border border-[#E5E2D9] hover:text-[#1A1A1A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Featured Story Hero Banner (If ALL category selected) */}
        {selectedCategory === 'ALL' && !searchQuery && featuredPost && (
          <div className="mb-16 bg-white text-[#1A1A1A] rounded-none overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-[#E5E2D9]">
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[10px] font-sans font-semibold text-[#2D5A27] bg-[#F2F0EB] px-3 py-1 rounded-full border border-[#E5E2D9] uppercase tracking-[0.2em]">
                  <Sparkles className="w-3.5 h-3.5 text-[#2D5A27]" />
                  <span>FEATURED COVER STORY</span>
                </div>
                <h3 className="font-serif-kr text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight italic">
                  {featuredPost.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#6B6658] font-light leading-relaxed line-clamp-3">
                  {featuredPost.summary}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E5E2D9] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={featuredPost.author.avatar}
                    alt={featuredPost.author.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-[#E5E2D9]"
                  />
                  <div>
                    <span className="font-sans font-bold text-xs text-[#1A1A1A] block">{featuredPost.author.name}</span>
                    <span className="font-sans text-[10px] text-[#8C887D] uppercase tracking-wider">{featuredPost.author.role}</span>
                  </div>
                </div>

                <button
                  id={`blog-btn-featured-${featuredPost.id}`}
                  onClick={() => setSelectedPost(featuredPost)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] font-sans text-xs uppercase tracking-[0.15em] rounded-full transition-all cursor-pointer"
                >
                  <span>커버스토리 읽기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto">
              <img
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, idx) => (
            <article
              key={post.id}
              className="bg-white overflow-hidden border border-[#E5E2D9] hover:border-[#2D5A27] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image Aspect Container */}
                <div className="relative aspect-[16/10] bg-[#F2F0EB] overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 bg-[#2D5A27] text-[#FCFBF7] text-[10px] font-sans font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                    {post.categoryName}
                  </span>
                  <div className="absolute top-3 right-3 bg-white/90 text-[#1A1A1A] text-[10px] font-sans px-2.5 py-0.5 rounded-full border border-[#E5E2D9] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#2D5A27]" />
                    {post.readTime}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-sans uppercase tracking-widest text-[#8C887D]">
                    <Calendar className="w-3.5 h-3.5 text-[#2D5A27]" />
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.author.name}</span>
                  </div>

                  <h3 className="font-serif-kr text-xl font-bold text-[#1A1A1A] group-hover:text-[#2D5A27] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="font-sans text-xs text-[#6B6658] leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {post.tags.slice(0, 3).map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[10px] font-sans text-[#2D5A27] bg-[#F2F0EB] px-2.5 py-0.5 rounded-full border border-[#E5E2D9]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 py-4 bg-[#FCFBF7] border-t border-[#E5E2D9] flex items-center justify-between">
                <span className="text-[11px] font-sans text-[#8C887D] flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600/20" /> {post.likes}
                </span>

                <button
                  id={`blog-btn-read-${post.id}`}
                  onClick={() => setSelectedPost(post)}
                  className="font-sans text-[10px] uppercase tracking-widest text-[#2D5A27] border-b border-[#2D5A27] pb-0.5 hover:opacity-80 transition-opacity flex items-center gap-1 cursor-pointer"
                >
                  <span>아티클 읽기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-16 bg-white border border-[#E5E2D9]">
            <p className="text-sm font-sans text-[#6B6658]">
              검색 조건에 맞는 동화 블로그 기사가 없습니다. 다른 키워드로 검색해 보세요.
            </p>
          </div>
        )}
      </div>

      {/* Blog Article Detail Reader Modal */}
      <BlogDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        onSelectProduceInquiry={onSelectProduceInquiry}
      />
    </section>
  );
};
