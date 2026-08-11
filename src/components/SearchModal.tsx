import React, { useState } from 'react';
import { BLOG_POSTS, SEASONAL_PRODUCE, AUCTION_ITEMS } from '../data/mockData';
import { BlogPost, SeasonalProduce, AuctionItem } from '../types';
import { Search, X, BookOpen, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPost: (post: BlogPost) => void;
  onSelectProduce: (produce: SeasonalProduce) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectPost,
  onSelectProduce,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const matchedPosts = query.trim()
    ? BLOG_POSTS.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.summary.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  const matchedProduce = query.trim()
    ? SEASONAL_PRODUCE.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.origin.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const matchedAuction = query.trim()
    ? AUCTION_ITEMS.filter(
        (a) =>
          a.name.toLowerCase().includes(query.toLowerCase()) ||
          a.mainOrigin.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
      <div className="relative w-full max-w-2xl bg-[#FCFBF7] shadow-xl border border-[#E5E2D9] overflow-hidden p-6 space-y-6">
        {/* Search Header Input */}
        <div className="flex items-center gap-3 border-b border-[#E5E2D9] pb-4">
          <Search className="w-5 h-5 text-[#2D5A27]" />
          <input
            type="text"
            autoFocus
            placeholder="검색어 입력 (예: 샤인머스캣, 논산 딸기, 영천, 경매, 보관법)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-sm font-sans bg-transparent text-[#1A1A1A] placeholder-[#8C887D] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#F2F0EB] rounded-full text-[#6B6658] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Pills if query empty */}
        {!query.trim() && (
          <div className="space-y-3 font-sans">
            <span className="text-[10px] font-bold text-[#8C887D] uppercase tracking-[0.2em] block">
              추천 인기 검색어
            </span>
            <div className="flex flex-wrap gap-2">
              {['샤인머스캣', '설향딸기', '경북 영천', '청송 사과', '경매시세', '과일 보관법', '한라봉'].map(
                (term, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuery(term)}
                    className="text-xs bg-[#F2F0EB] hover:bg-[#2D5A27] hover:text-[#FCFBF7] text-[#2D5A27] font-medium px-3.5 py-1 rounded-full border border-[#E5E2D9] transition-colors cursor-pointer uppercase tracking-wider"
                  >
                    #{term}
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {/* Search Results Display */}
        {query.trim() && (
          <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-1 font-sans">
            {/* Blog Posts Matches */}
            {matchedPosts.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-[#2D5A27] uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#2D5A27]" />
                  <span>블로그 & 매거진 기사 ({matchedPosts.length})</span>
                </h4>
                <div className="space-y-2">
                  {matchedPosts.map((post) => (
                    <div
                      key={post.id}
                      onClick={() => {
                        onClose();
                        onSelectPost(post);
                      }}
                      className="p-3.5 bg-white hover:bg-[#F2F0EB] border border-[#E5E2D9] cursor-pointer transition-colors flex items-center justify-between group"
                    >
                      <div className="space-y-0.5 max-w-lg">
                        <span className="text-[10px] font-bold text-[#2D5A27] uppercase tracking-wider">{post.categoryName}</span>
                        <h5 className="font-serif-kr font-bold text-sm text-[#1A1A1A] group-hover:text-[#2D5A27] line-clamp-1 italic">
                          {post.title}
                        </h5>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#2D5A27] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Seasonal Produce Matches */}
            {matchedProduce.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-[#2D5A27] uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#2D5A27]" />
                  <span>제철 농산물 큐레이션 ({matchedProduce.length})</span>
                </h4>
                <div className="space-y-2">
                  {matchedProduce.map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => {
                        onClose();
                        onSelectProduce(prod);
                      }}
                      className="p-3.5 bg-white hover:bg-[#F2F0EB] border border-[#E5E2D9] cursor-pointer transition-colors flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 object-cover border border-[#E5E2D9]"
                        />
                        <div>
                          <h5 className="font-serif-kr font-bold text-sm text-[#1A1A1A] group-hover:text-[#2D5A27]">
                            {prod.name}
                          </h5>
                          <p className="text-[10px] text-[#8C887D]">{prod.origin}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#2D5A27]">
                        {prod.estimatedAuctionPrice}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Auction Matches */}
            {matchedAuction.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-[#2D5A27] uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#2D5A27]" />
                  <span>가락동 실시간 경매 품목 ({matchedAuction.length})</span>
                </h4>
                <div className="space-y-2">
                  {matchedAuction.map((auc) => (
                    <div
                      key={auc.id}
                      className="p-3.5 bg-white border border-[#E5E2D9] flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#1A1A1A]">{auc.name}</span>
                        <span className="text-[#8C887D] ml-2">({auc.unit})</span>
                      </div>
                      <span className="font-serif-kr font-bold text-[#2D5A27]">
                        {auc.currentPrice.toLocaleString()}원
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {matchedPosts.length === 0 &&
              matchedProduce.length === 0 &&
              matchedAuction.length === 0 && (
                <div className="text-center py-8 text-xs font-sans text-[#8C887D]">
                  '{query}'에 대한 검색 결과가 없습니다. 다른 검색어를 입력해 보세요.
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
};
