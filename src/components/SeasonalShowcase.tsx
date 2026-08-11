import React, { useState } from 'react';
import { SEASONAL_PRODUCE } from '../data/mockData';
import { SeasonalProduce } from '../types';
import { Sparkles, MapPin, Award, Check, Eye } from 'lucide-react';

interface SeasonalShowcaseProps {
  onSelectProduce: (produce: SeasonalProduce) => void;
}

export const SeasonalShowcase: React.FC<SeasonalShowcaseProps> = ({ onSelectProduce }) => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'FRUIT' | 'VEGETABLE'>('ALL');

  const filteredProduce = SEASONAL_PRODUCE.filter(
    (item) => selectedCategory === 'ALL' || item.category === selectedCategory
  );

  return (
    <section id="seasonal-section" className="py-16 sm:py-24 bg-[#FCFBF7] text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-sans font-semibold text-[#2D5A27] bg-[#F2F0EB] px-3.5 py-1 rounded-full border border-[#E5E2D9] tracking-[0.2em] uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#2D5A27]" />
            <span>2026 SEASONAL FRESH SELECTION</span>
          </div>
          <h2 className="font-serif-kr text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] italic">
            이달의 제철 농산물 큐레이션
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#6B6658] leading-relaxed font-light">
            전국 최고 수준의 명품 농가에서 정성으로 기른 프리미엄 과일과 채소. 가락동 동화청과에서 엄격하게 당도와 신선도를 측정하여 선별했습니다.
          </p>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-2 pt-6 font-sans text-xs uppercase tracking-wider">
            <button
              id="sea-tab-all"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-5 py-2 rounded-full transition-all cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'bg-[#2D5A27] text-[#FCFBF7] shadow-xs'
                  : 'bg-[#F2F0EB] text-[#6B6658] border border-[#E5E2D9] hover:text-[#1A1A1A]'
              }`}
            >
              전체 보기
            </button>
            <button
              id="sea-tab-fruit"
              onClick={() => setSelectedCategory('FRUIT')}
              className={`px-5 py-2 rounded-full transition-all cursor-pointer ${
                selectedCategory === 'FRUIT'
                  ? 'bg-[#2D5A27] text-[#FCFBF7] shadow-xs'
                  : 'bg-[#F2F0EB] text-[#6B6658] border border-[#E5E2D9] hover:text-[#1A1A1A]'
              }`}
            >
              제철 과일 🍇
            </button>
            <button
              id="sea-tab-veg"
              onClick={() => setSelectedCategory('VEGETABLE')}
              className={`px-5 py-2 rounded-full transition-all cursor-pointer ${
                selectedCategory === 'VEGETABLE'
                  ? 'bg-[#2D5A27] text-[#FCFBF7] shadow-xs'
                  : 'bg-[#F2F0EB] text-[#6B6658] border border-[#E5E2D9] hover:text-[#1A1A1A]'
              }`}
            >
              신선 채소 🥬
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProduce.map((produce) => (
            <div
              key={produce.id}
              className="group bg-white overflow-hidden border border-[#E5E2D9] hover:border-[#2D5A27] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Aspect Container */}
                <div className="relative aspect-[4/3] bg-[#F2F0EB] overflow-hidden">
                  <img
                    src={produce.image}
                    alt={produce.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  {produce.isHot && (
                    <span className="absolute top-3 left-3 bg-[#2D5A27] text-[#FCFBF7] text-[10px] font-sans font-bold px-3 py-1 rounded-full tracking-[0.15em] uppercase shadow-xs">
                      BEST SELECTION
                    </span>
                  )}
                  {produce.brix && (
                    <span className="absolute top-3 right-3 bg-[#FCFBF7] text-[#2D5A27] text-[10px] font-sans font-bold px-3 py-1 rounded-full tracking-tight border border-[#E5E2D9]">
                      {produce.brix} Brix
                    </span>
                  )}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => onSelectProduce(produce)}
                      className="inline-flex items-center gap-1.5 bg-[#FCFBF7] text-[#2D5A27] font-sans text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>상세 정보 & 테이스팅 노트</span>
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[10px] font-sans font-semibold text-[#8C887D] tracking-[0.2em] uppercase block mb-1">
                      {produce.season}
                    </span>
                    <h3 className="font-serif-kr text-2xl font-bold text-[#1A1A1A] group-hover:text-[#2D5A27] transition-colors">
                      {produce.name}
                    </h3>
                    <p className="text-xs font-sans text-[#8C887D] mt-0.5 uppercase tracking-wider">{produce.englishName}</p>
                  </div>

                  <p className="text-xs font-sans text-[#6B6658] leading-relaxed line-clamp-2">
                    {produce.description}
                  </p>

                  {/* Farm Origin Badge */}
                  <div className="flex items-center gap-2 text-xs font-sans text-[#6B6658] bg-[#FCFBF7] p-2.5 border border-[#E5E2D9]">
                    <MapPin className="w-3.5 h-3.5 text-[#2D5A27] shrink-0" />
                    <span className="truncate font-medium">{produce.origin}</span>
                  </div>

                  {/* Tasting Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {produce.tastingNotes.map((note, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 text-[10px] font-sans font-medium text-[#2D5A27] bg-[#F2F0EB] px-2.5 py-1 rounded-full border border-[#E5E2D9]"
                      >
                        <Check className="w-2.5 h-2.5 text-[#2D5A27]" />
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Price & Action */}
              <div className="px-6 py-4 bg-[#FCFBF7] border-t border-[#E5E2D9] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-sans text-[#8C887D] block uppercase tracking-wider">가락동 예상 시세</span>
                  <span className="font-serif-kr font-bold text-base text-[#2D5A27]">
                    {produce.estimatedAuctionPrice}
                  </span>
                </div>
                <button
                  id={`sea-btn-detail-${produce.id}`}
                  onClick={() => onSelectProduce(produce)}
                  className="font-sans text-[10px] uppercase tracking-widest text-[#2D5A27] border-b border-[#2D5A27] pb-0.5 hover:opacity-80 transition-opacity flex items-center gap-1 cursor-pointer"
                >
                  <span>큐레이션 보기</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
