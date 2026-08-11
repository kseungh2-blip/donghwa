import React, { useState } from 'react';
import { AUCTION_ITEMS } from '../data/mockData';
import { AuctionItem } from '../types';
import { TrendingUp, TrendingDown, Minus, Search, Calendar, Scale, MapPin, MessageSquareQuote } from 'lucide-react';

interface AuctionTickerProps {
  onSelectInquiry: (item: AuctionItem) => void;
}

export const AuctionTicker: React.FC<AuctionTickerProps> = ({ onSelectInquiry }) => {
  const [filterCategory, setFilterCategory] = useState<'ALL' | 'FRUIT' | 'VEGETABLE'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = AUCTION_ITEMS.filter((item) => {
    const matchesCategory = filterCategory === 'ALL' || item.category === filterCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.mainOrigin.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="auction-section" className="py-16 sm:py-20 bg-[#FCFBF7] text-[#1A1A1A] border-t border-b border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[10px] font-sans font-semibold text-[#2D5A27] bg-[#F2F0EB] border border-[#E5E2D9] px-3 py-1 rounded-full uppercase tracking-[0.2em]">
              <Calendar className="w-3.5 h-3.5 text-[#2D5A27]" />
              <span>GARAK MARKET REAL-TIME AUCTION</span>
            </div>
            <h2 className="font-serif-kr text-3xl sm:text-4xl font-bold text-[#1A1A1A] italic">
              오늘의 가락동 농산물 경매 시세
            </h2>
            <p className="font-sans text-xs text-[#6B6658] font-light max-w-lg leading-relaxed">
              동화청과 전문 경매사가 주관하는 가락시장 실시간 낙찰 동향 및 산지별 최고가 리포트
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C887D]" />
              <input
                type="text"
                placeholder="품목명 또는 산지 검색 (예: 샤인, 논산)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-9 pr-4 py-2 bg-white border border-[#E5E2D9] rounded-full text-xs font-sans focus:outline-none focus:border-[#2D5A27]"
              />
            </div>

            <div className="flex items-center bg-[#F2F0EB] p-1 rounded-full border border-[#E5E2D9]">
              <button
                id="auc-filter-all"
                onClick={() => setFilterCategory('ALL')}
                className={`px-3.5 py-1.5 text-xs font-sans uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                  filterCategory === 'ALL'
                    ? 'bg-[#2D5A27] text-[#FCFBF7] shadow-xs'
                    : 'text-[#6B6658] hover:text-[#1A1A1A]'
                }`}
              >
                전체
              </button>
              <button
                id="auc-filter-fruit"
                onClick={() => setFilterCategory('FRUIT')}
                className={`px-3.5 py-1.5 text-xs font-sans uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                  filterCategory === 'FRUIT'
                    ? 'bg-[#2D5A27] text-[#FCFBF7] shadow-xs'
                    : 'text-[#6B6658] hover:text-[#1A1A1A]'
                }`}
              >
                과일류
              </button>
              <button
                id="auc-filter-veg"
                onClick={() => setFilterCategory('VEGETABLE')}
                className={`px-3.5 py-1.5 text-xs font-sans uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                  filterCategory === 'VEGETABLE'
                    ? 'bg-[#2D5A27] text-[#FCFBF7] shadow-xs'
                    : 'text-[#6B6658] hover:text-[#1A1A1A]'
                }`}
              >
                채소류
              </button>
            </div>
          </div>
        </div>

        {/* Auction Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isUp = item.changePercent > 0;
            const isDown = item.changePercent < 0;

            return (
              <div
                key={item.id}
                className="bg-white p-6 border border-[#E5E2D9] transition-all flex flex-col justify-between group hover:border-[#2D5A27]"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-2 pb-4 border-b border-[#E5E2D9]">
                    <div>
                      <span className="text-[10px] font-sans font-semibold text-[#8C887D] uppercase tracking-widest block mb-1">
                        {item.unit} · {item.grade}급
                      </span>
                      <h3 className="font-serif-kr text-xl font-bold text-[#1A1A1A] group-hover:text-[#2D5A27] transition-colors">
                        {item.name}
                      </h3>
                    </div>

                    {/* Price Change Badge */}
                    <div
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-sans font-semibold tracking-wide ${
                        isUp
                          ? 'bg-rose-50 text-rose-800 border border-rose-200'
                          : isDown
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-[#F2F0EB] text-[#6B6658] border border-[#E5E2D9]'
                      }`}
                    >
                      {isUp && <TrendingUp className="w-3.5 h-3.5" />}
                      {isDown && <TrendingDown className="w-3.5 h-3.5" />}
                      {!isUp && !isDown && <Minus className="w-3.5 h-3.5" />}
                      <span>
                        {isUp ? `+${item.changePercent}%` : `${item.changePercent}%`}
                      </span>
                    </div>
                  </div>

                  {/* Main Price Stats */}
                  <div className="py-5 space-y-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-sans text-[#6B6658]">경매 평균 낙찰가</span>
                      <span className="font-serif-kr text-2xl font-bold text-[#2D5A27]">
                        {item.currentPrice.toLocaleString()}원
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs font-sans bg-[#FCFBF7] p-3 border border-[#E5E2D9]">
                      <div className="flex items-center gap-1.5 text-[#6B6658]">
                        <MapPin className="w-3.5 h-3.5 text-[#2D5A27]" />
                        <span className="truncate">{item.mainOrigin}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#6B6658] justify-end">
                        <Scale className="w-3.5 h-3.5 text-[#2D5A27]" />
                        <span>반입량: {item.volumeTons}톤</span>
                      </div>
                    </div>

                    {/* Auctioneer Commentary */}
                    <div className="pt-1">
                      <div className="flex items-start gap-2 text-xs font-sans text-[#6B6658] bg-[#F2F0EB] p-3 border border-[#E5E2D9]">
                        <MessageSquareQuote className="w-4 h-4 text-[#2D5A27] shrink-0 mt-0.5" />
                        <p className="line-clamp-2 italic leading-relaxed text-[11px]">
                          "{item.auctioneerNote}"
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Card Footer */}
                <div className="pt-4 border-t border-[#E5E2D9] flex items-center justify-between text-[11px] font-sans">
                  <span className="text-[#8C887D]">{item.updatedAt}</span>
                  <button
                    id={`auc-btn-inquiry-${item.id}`}
                    onClick={() => onSelectInquiry(item)}
                    className="font-sans text-[10px] uppercase tracking-widest text-[#2D5A27] border-b border-[#2D5A27] pb-0.5 hover:opacity-80 transition-opacity cursor-pointer"
                  >
                    출하 상담 신청 →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12 bg-white border border-[#E5E2D9]">
            <p className="text-sm font-sans text-[#6B6658]">
              검색 조건에 해당되는 경매 품목이 없습니다. 다른 품목명을 입력해 보세요.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
