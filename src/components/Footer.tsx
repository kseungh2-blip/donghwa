import React from 'react';
import { MapPin, Phone, Clock, ExternalLink, Building2 } from 'lucide-react';

interface FooterProps {
  onSelectNav: (tab: string) => void;
  onOpenConsignment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectNav, onOpenConsignment }) => {
  return (
    <footer className="bg-[#FCFBF7] text-[#1A1A1A] font-sans border-t border-[#E5E2D9]">
      {/* Top Banner */}
      <div className="bg-[#F2F0EB] py-4 px-4 border-b border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#2D5A27]" />
            <span className="font-semibold text-[#1A1A1A]">가락시장 농산물 경매 전문 도매시장법인</span>
            <span className="text-[#8C887D]">|</span>
            <span className="text-[#2D5A27]">엽채류 · 채소류 · 과일류 전 품목</span>
          </div>

          <button
            onClick={onOpenConsignment}
            className="text-[#2D5A27] hover:underline font-semibold flex items-center gap-1 cursor-pointer uppercase tracking-wider text-[11px]"
          >
            <span>전국 농가 산지 출하 상담 접수중</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        {/* Brand & Corporate Overview (Item 12 from User Doc) */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center font-serif font-bold text-xl">
              東
            </div>
            <div>
              <span className="font-serif-kr text-xl font-bold text-[#1A1A1A] block">
                동화청과주식회사
              </span>
              <span className="text-[10px] text-[#8C887D] uppercase tracking-[0.2em] font-semibold">
                DONGHWA PRODUCE CO., LTD.
              </span>
            </div>
          </div>

          <p className="font-sans text-xs text-[#6B6658] font-light leading-relaxed max-w-md">
            가락시장에서 채소와 과일 전 품목을 취급하며 특히 엽채류에 강점을 가진 농산물 경매 전문 도매시장법인입니다.
          </p>

          <div className="pt-1 text-xs font-sans text-[#1A1A1A] space-y-1 border-t border-[#E5E2D9] max-w-md">
            <p className="font-semibold">대표자: <span className="font-normal text-[#6B6658]">홍성호</span></p>
          </div>

          <div className="pt-2 flex items-center gap-3 text-[10px] uppercase tracking-widest text-[#2D5A27]">
            <span className="bg-[#F2F0EB] px-3 py-1 rounded-full border border-[#E5E2D9]">
              가락시장 도매시장법인
            </span>
            <span className="bg-[#F2F0EB] px-3 py-1 rounded-full border border-[#E5E2D9]">
              엽채류 특화
            </span>
          </div>
        </div>

        {/* Quick Nav */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="font-sans font-bold text-xs text-[#1A1A1A] uppercase tracking-[0.2em]">
            메뉴 안내
          </h4>
          <ul className="space-y-2.5 text-xs font-sans text-[#6B6658]">
            <li>
              <button
                onClick={() => onSelectNav('home')}
                className="hover:text-[#2D5A27] transition-colors cursor-pointer"
              >
                메인 홈
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  const elem = document.getElementById('company-overview');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-[#2D5A27] transition-colors cursor-pointer"
              >
                동화청과 소개
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  const elem = document.getElementById('auctioneers-section');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-[#2D5A27] transition-colors cursor-pointer font-semibold text-[#2D5A27]"
              >
                품목별 전문 경매사 안내
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  const elem = document.getElementById('products-section');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-[#2D5A27] transition-colors cursor-pointer"
              >
                주요 취급 품목 (엽채·채소·과일)
              </button>
            </li>
            <li>
              <button
                onClick={() => onSelectNav('blog')}
                className="hover:text-[#2D5A27] transition-colors cursor-pointer"
              >
                동화 블로그 & 농경 매거진
              </button>
            </li>
            <li>
              <button
                onClick={() => onSelectNav('auction')}
                className="hover:text-[#2D5A27] transition-colors cursor-pointer"
              >
                실시간 가락동 경매 시세
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="font-sans font-bold text-xs text-[#1A1A1A] uppercase tracking-[0.2em]">
            고객센터 & 위치
          </h4>
          <div className="space-y-2.5 text-xs font-sans text-[#6B6658]">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#2D5A27] shrink-0 mt-0.5" />
              <span>서울특별시 송파구 양재대로 932 가락동 농수산물도매시장 청과동 102호</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#2D5A27] shrink-0" />
              <span>대표전화: 02-3435-0000 | 팩스: 02-3435-0001</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#2D5A27] shrink-0" />
              <span>상담 가능 시간: 평일 08:00 ~ 18:00 (주말/공휴일 출하상담 운영)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-[#F2F0EB] py-6 px-4 text-center font-sans text-[10px] uppercase tracking-[0.2em] text-[#8C887D] border-t border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 동화청과주식회사 (대표자 홍성호). ALL RIGHTS RESERVED.</p>
          <p>가락시장 채소·과일 경매 전문 도매시장법인</p>
        </div>
      </div>
    </footer>
  );
};
