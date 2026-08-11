import React, { useState, useEffect } from 'react';
import { Search, Compass, PhoneCall, Sparkles, Menu, X, ChevronRight, TrendingUp } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenQuiz: () => void;
  onOpenConsignment: () => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenQuiz,
  onOpenConsignment,
  onOpenSearch,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: '홈' },
    { id: 'brand', label: '동화 소개' },
    { id: 'auctioneers', label: '품목별 경매사' },
    { id: 'seasonal', label: '제철 큐레이션' },
    { id: 'auction', label: '실시간 경매시세' },
    { id: 'blog', label: '농경 매거진' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(`${id}-section`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full font-sans transition-all duration-300">
      {/* Top Ticker Bar */}
      <div className="bg-[#2D5A27] text-[#FCFBF7] text-xs py-2 px-4 border-b border-[#2D5A27]/20 font-sans">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden text-nowrap">
            <span className="inline-flex items-center gap-1.5 bg-white/10 text-[#FCFBF7] text-[10px] uppercase font-semibold tracking-[0.2em] px-2.5 py-0.5 rounded-full border border-white/20">
              <TrendingUp className="w-3 h-3" /> Live Garak Market
            </span>
            <p className="text-[#FCFBF7]/90 text-xs truncate font-light tracking-wide">
              [가락동 대표 경매] 오늘 04:15 샤인머스캣(2kg) 28,500원(▲6.3%) · 논산 설향딸기(1kg) 19,800원 · 청송 부사(10kg) 68,000원
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[10px] uppercase tracking-[0.15em] text-[#FCFBF7]/80">
            <span>가락동 도매시장 102동</span>
            <span className="w-1 h-1 rounded-full bg-white/50" />
            <span>경매상담: 02-3435-0000</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FCFBF7]/95 backdrop-blur-md shadow-xs border-b border-[#E5E2D9] py-3'
            : 'bg-[#FCFBF7] border-b border-[#E5E2D9] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            id="header-brand-logo"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center font-serif font-bold text-lg group-hover:bg-[#23481f] transition-colors border border-[#2D5A27]">
              東
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif-editorial text-2xl font-bold tracking-tighter text-[#2D5A27]">
                  DONGHWA <span className="font-light text-[#8C887D]">CHEONG-GWA</span>
                </span>
              </div>
              <p className="font-sans text-[10px] text-[#6B6658] uppercase tracking-[0.15em] font-medium">
                가락시장 대표 농산물 경매법인
              </p>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 font-sans text-xs uppercase tracking-widest text-[#6B6658]">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`py-1 text-xs uppercase tracking-widest transition-colors relative cursor-pointer ${
                    isActive
                      ? 'text-[#2D5A27] font-semibold'
                      : 'hover:text-[#2D5A27]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#2D5A27]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Tools */}
          <div className="hidden sm:flex items-center gap-2 lg:gap-3">
            <div className="hidden lg:block font-sans text-[10px] uppercase tracking-[0.2em] border border-[#D1CDC2] px-3.5 py-1.5 rounded-full text-[#6B6658]">
              Garak Market No.1
            </div>

            <button
              id="header-btn-quiz"
              onClick={onOpenQuiz}
              className="inline-flex items-center gap-1.5 text-xs font-sans text-[#2D5A27] bg-[#F2F0EB] hover:bg-[#E9E5DE] px-3.5 py-2 rounded-full transition-colors cursor-pointer border border-[#E5E2D9]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#2D5A27]" />
              <span>제철 취향 찾기</span>
            </button>

            <button
              id="header-btn-search"
              onClick={onOpenSearch}
              className="p-2 text-[#6B6658] hover:text-[#2D5A27] hover:bg-[#F2F0EB] rounded-full transition-colors cursor-pointer"
              title="검색"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              id="header-btn-consignment"
              onClick={onOpenConsignment}
              className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-wider text-[#FCFBF7] bg-[#2D5A27] hover:bg-[#23481f] px-4 py-2 rounded-full transition-all cursor-pointer shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#FCFBF7]" />
              <span>출하 문의</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="header-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1A1918] rounded-lg hover:bg-[#EAE8DE] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F8F7F2] border-b border-[#E5E2D9] shadow-lg px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-1 gap-1 pt-2 border-t border-[#EAE7DC]">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center justify-between ${
                  activeTab === item.id
                    ? 'bg-[#1C3A27] text-[#F8F7F2]'
                    : 'text-[#363330] hover:bg-[#EAE8DE]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#EAE7DC] space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuiz();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#EAE8DE] text-[#1C3A27] font-medium text-xs rounded-lg border border-[#D5D1C2]"
            >
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              <span>나만의 제철 농산물 취향 테스트</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsignment();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1C3A27] text-[#F8F7F2] font-semibold text-xs rounded-lg border border-[#C5A059]/40 shadow-sm"
            >
              <PhoneCall className="w-4 h-4 text-[#C5A059]" />
              <span>가락시장 산지 출하 상담 및 경매 신청</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
