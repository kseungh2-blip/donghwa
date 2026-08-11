import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  PhoneCall,
  Mail,
  Award,
  Leaf,
  Apple,
  Carrot,
  Flame,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { MOCK_AUCTIONEERS } from '../data/mockData';
import { Auctioneer } from '../types';

interface AuctioneerDirectoryProps {
  onOpenConsignmentWithItem?: (item: string) => void;
}

export const AuctioneerDirectory: React.FC<AuctioneerDirectoryProps> = ({
  onOpenConsignmentWithItem
}) => {
  const [selectedDept, setSelectedDept] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredAuctioneers = useMemo(() => {
    return MOCK_AUCTIONEERS.filter((auc) => {
      // Dept filter
      if (selectedDept !== 'ALL') {
        if (selectedDept === 'LEAFY' && auc.department !== 'LEAFY') return false;
        if (selectedDept === 'FRUIT' && auc.department !== 'FRUIT') return false;
        if (selectedDept === 'VEGETABLE' && auc.department !== 'VEGETABLE') return false;
        if (selectedDept === 'SEASONING' && auc.department !== 'SEASONING') return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = auc.name.toLowerCase().includes(q);
        const matchesItems = auc.assignedItems.some((item) => item.toLowerCase().includes(q));
        const matchesDept = auc.departmentName.toLowerCase().includes(q);
        const matchesSpecialty = auc.specialty.toLowerCase().includes(q);
        return matchesName || matchesItems || matchesDept || matchesSpecialty;
      }

      return true;
    });
  }, [selectedDept, searchQuery]);

  return (
    <section id="auctioneers-section" className="py-20 sm:py-28 bg-[#FCFBF7] border-t border-[#E5E2D9] font-sans text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#2D5A27] bg-[#F2F0EB] px-3.5 py-1.5 rounded-full border border-[#E5E2D9] tracking-[0.2em] uppercase">
            <Users className="w-3.5 h-3.5 text-[#2D5A27]" />
            <span>동화청과 핵심 자산 | 품목별 전문 경매사</span>
          </div>

          <h2 className="font-serif-kr text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] leading-tight italic">
            동화청과의 핵심 재산,<br />
            품목별 전문 경매사 라인업
          </h2>

          <p className="font-sans text-xs sm:text-sm text-[#6B6658] font-light leading-relaxed">
            가락시장 현장의 40년 신뢰. 엽채류, 채소류, 과일류 전 품목에서 수십 년간 쌓아온 전문 경매사의 노하우가 생산자의 정성을 정직한 최적의 시세로 증명합니다.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-[#F2F0EB] p-4 sm:p-6 border border-[#E5E2D9] rounded-2xl space-y-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Dept Tabs */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              {[
                { id: 'ALL', label: '전체 경매사' },
                { id: 'LEAFY', label: '🍃 엽채류 특화' },
                { id: 'FRUIT', label: '🍎 과일류' },
                { id: 'VEGETABLE', label: '🥕 근채·버섯류' },
                { id: 'SEASONING', label: '🌶️ 양념·채소류' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedDept(tab.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                    selectedDept === tab.id
                      ? 'bg-[#2D5A27] text-[#FCFBF7] shadow-xs'
                      : 'bg-white text-[#6B6658] hover:bg-[#E5E2D9] border border-[#E5E2D9]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#8C887D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="품목명(배추, 귤, 참외) 또는 경매사 이름 검색..."
                className="w-full bg-white border border-[#E5E2D9] rounded-full pl-10 pr-4 py-2 text-xs text-[#1A1A1A] placeholder-[#8C887D] focus:outline-none focus:border-[#2D5A27] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C887D] hover:text-[#1A1A1A]"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Auctioneer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredAuctioneers.map((auc) => (
            <div
              key={auc.id}
              className="bg-white border border-[#E5E2D9] rounded-2xl p-6 sm:p-7 space-y-6 flex flex-col justify-between hover:border-[#2D5A27] hover:shadow-md transition-all group"
            >
              <div className="space-y-5">
                {/* Header Profile Info */}
                <div className="flex items-start gap-4">
                  <div className="relative shrink-0">
                    <img
                      src={auc.profileImage}
                      alt={auc.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#E5E2D9] group-hover:border-[#2D5A27] group-hover:scale-105 shadow-xs transition-all duration-300"
                    />
                    {auc.isFeatured && (
                      <span className="absolute -bottom-1 -right-1 bg-[#2D5A27] text-white p-1 rounded-full text-[10px]" title="대표 수석경매사">
                        <Sparkles className="w-3 h-3 text-white" />
                      </span>
                    )}
                  </div>

                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold text-[#2D5A27] bg-[#F2F0EB] px-2.5 py-0.5 rounded-full border border-[#E5E2D9]">
                        {auc.departmentName}
                      </span>
                      <span className="text-[10px] text-[#8C887D] font-medium">
                        경력 {auc.yearsExperience}년
                      </span>
                    </div>

                    <h3 className="font-serif-kr text-xl font-bold text-[#1A1A1A] group-hover:text-[#2D5A27] transition-colors flex items-center gap-2">
                      <span>{auc.name}</span>
                      <span className="text-xs font-sans font-normal text-[#6B6658]">
                        {auc.title}
                      </span>
                    </h3>

                    <p className="text-xs text-[#8C887D] font-light truncate">
                      {auc.specialty}
                    </p>
                  </div>
                </div>

                {/* Assigned Produce Chips */}
                <div className="space-y-2 pt-2 border-t border-[#F2F0EB]">
                  <span className="text-[10px] font-bold text-[#6B6658] uppercase tracking-wider block">
                    담당 주요 품목
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {auc.assignedItems.map((item, idx) => (
                      <span
                        key={idx}
                        className="bg-[#F2F0EB] hover:bg-[#E5E2D9] text-[#1A1A1A] text-xs font-sans px-2.5 py-1 rounded-md border border-[#E5E2D9] transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Greeting Quote */}
                <div className="bg-[#FCFBF7] p-3.5 rounded-xl border border-[#E5E2D9] text-xs text-[#6B6658] italic font-serif-kr leading-relaxed">
                  "{auc.greetingQuote}"
                </div>
              </div>

              {/* Footer Actions & Contact */}
              <div className="pt-4 border-t border-[#E5E2D9] space-y-3">
                <div className="flex items-center justify-between text-xs text-[#6B6658] font-sans">
                  <div className="flex items-center gap-1.5 text-[#2D5A27] font-semibold">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>직통: {auc.phoneDirect}</span>
                  </div>
                  {auc.email && (
                    <span className="text-[10px] text-[#8C887D] truncate max-w-[120px]">
                      {auc.email}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => {
                    const firstProduce = auc.assignedItems[0] || '채소/과일';
                    if (onOpenConsignmentWithItem) {
                      onOpenConsignmentWithItem(firstProduce);
                    }
                  }}
                  className="w-full py-2.5 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] text-xs font-semibold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 text-[#FCFBF7]" />
                  <span>{auc.name} 경매사와 1:1 출하 상담</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredAuctioneers.length === 0 && (
          <div className="text-center py-16 bg-white border border-[#E5E2D9] rounded-2xl space-y-3">
            <Search className="w-8 h-8 text-[#8C887D] mx-auto" />
            <h4 className="font-serif-kr text-lg font-bold text-[#1A1A1A]">
              검색 조건에 해당되는 경매사가 없습니다
            </h4>
            <p className="text-xs text-[#6B6658]">
              다른 품목명이나 경매사 이름을 검색해보세요. 대표전화(02-3435-7000)로도 상담 가능합니다.
            </p>
            <button
              onClick={() => {
                setSelectedDept('ALL');
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 bg-[#F2F0EB] text-[#2D5A27] text-xs font-semibold rounded-full border border-[#E5E2D9]"
            >
              전체 경매사 보기
            </button>
          </div>
        )}

        {/* Bottom Banner for Consignment Contact */}
        <div className="bg-[#2D5A27] text-[#FCFBF7] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] font-bold text-[#FCFBF7]/80 uppercase tracking-[0.2em] block">
              NATIONAL CONSIGNMENT CONSULTING
            </span>
            <h3 className="font-serif-kr text-2xl sm:text-3xl font-bold italic">
              원하시는 품목의 경매사에게 직접 출하 문의하세요
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#E5E2D9] font-light max-w-xl">
              가락동 동화청과 경매사들이 전국 12,000여 산지 농가와 1:1 맞춤 상담을 진행합니다. 새벽 상장부터 낙찰 후 정산까지 투명하게 지원합니다.
            </p>
          </div>

          <button
            onClick={() => {
              if (onOpenConsignmentWithItem) onOpenConsignmentWithItem('');
            }}
            className="shrink-0 px-7 py-3.5 bg-white text-[#2D5A27] font-semibold text-xs rounded-full hover:bg-[#E5E2D9] transition-all cursor-pointer shadow-sm flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-[#2D5A27]" />
            <span>가락동 출하 상담 접수하기</span>
          </button>
        </div>
      </div>
    </section>
  );
};
