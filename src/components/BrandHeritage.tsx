import React from 'react';
import {
  Building2,
  ShieldCheck,
  Scale,
  Leaf,
  Apple,
  Carrot,
  TrendingUp,
  Link,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Sparkles,
  HelpCircle,
  HeartHandshake
} from 'lucide-react';

interface BrandHeritageProps {
  onOpenConsignment?: () => void;
  onSelectNav?: (tab: string) => void;
}

export const BrandHeritage: React.FC<BrandHeritageProps> = ({
  onOpenConsignment,
  onSelectNav
}) => {
  const handleScrollTo = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const leafyGreens = [
    '배추', '양배추', '상추', '시금치',
    '깻잎', '부추', '청경채', '쑥갓', '기타 엽채류'
  ];

  return (
    <div id="brand-section" className="w-full font-sans bg-[#FCFBF7] text-[#1A1A1A]">
      {/* 2. 회사 소개 (Company Overview) */}
      <section id="company-overview" className="py-20 sm:py-28 bg-[#FCFBF7] border-t border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#2D5A27] bg-[#F2F0EB] px-3.5 py-1.5 rounded-full border border-[#E5E2D9] tracking-[0.2em] uppercase">
                <Building2 className="w-3.5 h-3.5 text-[#2D5A27]" />
                <span>회사 소개 | DONGHWA PRODUCE</span>
              </div>

              <h2 className="font-serif-kr text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] leading-tight italic">
                농산물의 가치를<br />시장에서 제대로 평가받도록 연결합니다
              </h2>

              <div className="space-y-4 font-sans text-sm sm:text-base text-[#6B6658] font-light leading-relaxed">
                <p>
                  동화청과주식회사는 대한민국 농산물 유통의 중심인 <strong className="text-[#1A1A1A] font-semibold">가락시장</strong>을 기반으로 농산물 경매와 유통을 전문적으로 담당하는 도매시장법인입니다.
                </p>
                <p>
                  산지에서 정성껏 생산된 농산물이 시장에서 적정한 가치를 인정받고, 구매자가 필요한 농산물을 안정적으로 거래할 수 있도록 <strong className="text-[#2D5A27] font-semibold">생산자와 시장을 연결하는 핵심 다리 역할</strong>을 수행하고 있습니다.
                </p>
                <p>
                  채소와 과일 전 품목을 폭넓게 취급하며, 특히 신선도가 가장 중요한 <strong className="text-[#1A1A1A] font-semibold">엽채류 분야의 탁월한 현장 전문성</strong>을 바탕으로 생산자와 구매자 모두가 신뢰할 수 있는 투명한 거래 환경을 만들어가고 있습니다.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-sans">
                <button
                  onClick={() => handleScrollTo('products-section')}
                  className="px-6 py-3 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] font-semibold uppercase tracking-wider rounded-full transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <span>주요 품목 둘러보기</span>
                  <ArrowRight className="w-4 h-4 text-[#FCFBF7]" />
                </button>

                {onOpenConsignment && (
                  <button
                    onClick={onOpenConsignment}
                    className="px-6 py-3 bg-[#F2F0EB] hover:bg-[#E5E2D9] text-[#1A1A1A] border border-[#E5E2D9] font-medium rounded-full transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 text-[#2D5A27]" />
                    <span>출하 문의 및 경매 상담</span>
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="bg-[#F2F0EB] border border-[#E5E2D9] p-8 sm:p-10 space-y-8 relative">
                <div className="space-y-2 border-b border-[#E5E2D9] pb-6">
                  <span className="text-[10px] font-bold text-[#2D5A27] uppercase tracking-[0.2em] block">GARAK MARKET LEADER</span>
                  <h3 className="font-serif-kr text-2xl font-bold text-[#1A1A1A] italic">동화청과 핵심 현황</h3>
                </div>

                <div className="space-y-6 text-xs font-sans">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center shrink-0">
                      <Scale className="w-5 h-5 text-[#FCFBF7]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1A1A1A] text-sm">가락시장 지정 도매시장법인</h4>
                      <p className="text-[#6B6658] mt-0.5">공정하고 신속한 전자경매 시스템 운용</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center shrink-0">
                      <Leaf className="w-5 h-5 text-[#FCFBF7]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1A1A1A] text-sm">엽채류 분야 압도적 전문성</h4>
                      <p className="text-[#6B6658] mt-0.5">배추, 양배추, 상추, 시금치 등 엽채류 특화 경매</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center shrink-0">
                      <HeartHandshake className="w-5 h-5 text-[#FCFBF7]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1A1A1A] text-sm">생산자 & 구매자 맞춤 파트너</h4>
                      <p className="text-[#6B6658] mt-0.5">실시간 시세 정보 제공 및 1:1 출하 컨설팅</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 동화청과의 핵심 강점 (Core Competencies) */}
      <section className="py-20 sm:py-24 bg-[#F2F0EB] border-t border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-semibold text-[#2D5A27] uppercase tracking-[0.2em] block">CORE COMPETENCIES</span>
            <h2 className="font-serif-kr text-3xl sm:text-4xl font-bold text-[#1A1A1A] italic">
              현장에서 만들어온 동화청과의 경쟁력
            </h2>
            <p className="text-xs sm:text-sm text-[#6B6658] font-light leading-relaxed">
              가락시장 현장의 경험과 전문성을 바탕으로 산지와 시장을 든든하게 연결합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 01 */}
            <div className="bg-white p-8 border border-[#E5E2D9] space-y-4 hover:border-[#2D5A27] transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <span className="font-serif-kr text-3xl font-bold text-[#2D5A27] italic block">01</span>
                <div>
                  <h3 className="font-serif-kr text-lg font-bold text-[#1A1A1A]">가락시장 기반</h3>
                  <p className="text-xs font-bold text-[#2D5A27] mt-1">대한민국 농산물 유통의 중심에서</p>
                </div>
                <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                  가락시장 현장에서 농산물의 출하와 거래 흐름을 살피며 생산자와 구매자를 연결합니다.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F2F0EB]">
                <span className="text-[10px] text-[#8C887D] uppercase tracking-wider font-semibold">가락시장 현장 중심</span>
              </div>
            </div>

            {/* 02 */}
            <div className="bg-white p-8 border border-[#E5E2D9] space-y-4 hover:border-[#2D5A27] transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <span className="font-serif-kr text-3xl font-bold text-[#2D5A27] italic block">02</span>
                <div>
                  <h3 className="font-serif-kr text-lg font-bold text-[#1A1A1A]">엽채류 전문성</h3>
                  <p className="text-xs font-bold text-[#2D5A27] mt-1">신선도가 중요한 품목일수록 전문성이 필요합니다</p>
                </div>
                <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                  동화청과는 엽채류를 주력 품목으로 시장 상황과 상품 특성을 이해하고 신속하고 안정적인 거래를 지원합니다.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F2F0EB]">
                <span className="text-[10px] text-[#8C887D] uppercase tracking-wider font-semibold">엽채류 주력 법인</span>
              </div>
            </div>

            {/* 03 */}
            <div className="bg-white p-8 border border-[#E5E2D9] space-y-4 hover:border-[#2D5A27] transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <span className="font-serif-kr text-3xl font-bold text-[#2D5A27] italic block">03</span>
                <div>
                  <h3 className="font-serif-kr text-lg font-bold text-[#1A1A1A]">채소·과일 전 품목</h3>
                  <p className="text-xs font-bold text-[#2D5A27] mt-1">다양한 농산물을 한 곳에서</p>
                </div>
                <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                  엽채류뿐만 아니라 다양한 채소와 과일을 취급하며 시장과 고객의 다양한 수요에 대응합니다.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F2F0EB]">
                <span className="text-[10px] text-[#8C887D] uppercase tracking-wider font-semibold">농산물 종합 거래</span>
              </div>
            </div>

            {/* 04 */}
            <div className="bg-white p-8 border border-[#E5E2D9] space-y-4 hover:border-[#2D5A27] transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <span className="font-serif-kr text-3xl font-bold text-[#2D5A27] italic block">04</span>
                <div>
                  <h3 className="font-serif-kr text-lg font-bold text-[#1A1A1A]">공정한 거래</h3>
                  <p className="text-xs font-bold text-[#2D5A27] mt-1">농산물의 올바른 가치를 위해</p>
                </div>
                <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                  경매를 통해 농산물의 시장 가치를 형성하고 생산자와 구매자가 모두 신뢰할 수 있는 거래를 지향합니다.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F2F0EB]">
                <span className="text-[10px] text-[#8C887D] uppercase tracking-wider font-semibold">투명한 경매 시스템</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 주요 취급 품목 (Main Products) */}
      <section id="products-section" className="py-20 sm:py-28 bg-[#FCFBF7] border-t border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-semibold text-[#2D5A27] uppercase tracking-[0.2em] block">MAIN CATEGORIES</span>
            <h2 className="font-serif-kr text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] italic">
              신선한 농산물을 폭넓게 취급합니다
            </h2>
            <p className="text-xs sm:text-sm text-[#6B6658] font-light leading-relaxed">
              동화청과는 채소와 과일 전 품목을 취급합니다. 그중에서도 엽채류를 중심으로 높은 현장 전문성을 축적하고 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 엽채류 Card (Featured) */}
            <div className="bg-[#2D5A27] text-[#FCFBF7] p-8 sm:p-10 border border-[#2D5A27] space-y-6 flex flex-col justify-between shadow-md">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/20 pb-4">
                  <div className="flex items-center gap-3">
                    <Leaf className="w-6 h-6 text-[#FCFBF7]" />
                    <h3 className="font-serif-kr text-2xl font-bold">엽채류</h3>
                  </div>
                  <span className="bg-white/15 text-[#FCFBF7] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    핵심 주력 품목
                  </span>
                </div>

                <p className="text-xs text-[#E5E2D9] font-light leading-relaxed">
                  동화청과의 핵심 주력 품목으로, 신선도 유지가 생명인 엽채류 시장에서 독보적인 현장 경매 노하우를 발휘합니다.
                </p>

                <div className="space-y-3 pt-2">
                  <span className="text-[10px] font-semibold text-[#FCFBF7]/80 uppercase tracking-widest block">
                    취급 대표 품목:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {leafyGreens.map((item, idx) => (
                      <span
                        key={idx}
                        className="bg-white/10 text-[#FCFBF7] text-xs font-sans px-3 py-1.5 border border-white/20"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/20 text-xs font-light text-[#E5E2D9]">
                가락동 엽채류 경매 최고 적정가 평가 형성
              </div>
            </div>

            {/* 채소류 Card */}
            <div className="bg-white text-[#1A1A1A] p-8 sm:p-10 border border-[#E5E2D9] space-y-6 flex flex-col justify-between hover:border-[#2D5A27] transition-all">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-4">
                  <div className="flex items-center gap-3">
                    <Carrot className="w-6 h-6 text-[#2D5A27]" />
                    <h3 className="font-serif-kr text-2xl font-bold">채소류</h3>
                  </div>
                  <span className="bg-[#F2F0EB] text-[#2D5A27] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-[#E5E2D9]">
                    전국 산지 직송
                  </span>
                </div>

                <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                  다양한 산지의 신선 채소를 시장과 연결합니다. 근채류, 과채류, 양념채소 등 전국 최고 산지의 신선함을 안정적으로 다룹니다.
                </p>

                <ul className="space-y-2 text-xs font-sans text-[#1A1A1A] pt-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                    <span>양파, 마늘, 생강 등 양념 채소류</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                    <span>무, 당근, 고구마, 감자 등 근채류</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                    <span>오이, 호박, 가지, 토마토 등 과채류</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E5E2D9] text-xs text-[#8C887D]">
                안정적인 수급 조율 및 계절별 산지 연결
              </div>
            </div>

            {/* 과일류 Card */}
            <div className="bg-white text-[#1A1A1A] p-8 sm:p-10 border border-[#E5E2D9] space-y-6 flex flex-col justify-between hover:border-[#2D5A27] transition-all">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-4">
                  <div className="flex items-center gap-3">
                    <Apple className="w-6 h-6 text-[#2D5A27]" />
                    <h3 className="font-serif-kr text-2xl font-bold">과일류</h3>
                  </div>
                  <span className="bg-[#F2F0EB] text-[#2D5A27] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-[#E5E2D9]">
                    고당도 명상품
                  </span>
                </div>

                <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                  계절과 산지에 따라 다양한 과일을 취급합니다. 당도 측정과 정밀 품질 엄수로 소비자 식탁까지 고품질 과일을 보증합니다.
                </p>

                <ul className="space-y-2 text-xs font-sans text-[#1A1A1A] pt-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                    <span>샤인머스캣, 거봉, 포도류</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                    <span>사과, 배, 감 등 전통 제철 과일</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                    <span>딸기, 한라봉, 만감류 및 기타 과일</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E5E2D9] text-xs text-[#8C887D]">
                철저한 당도 검사 및 엄격한 성상 분류
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 동화청과가 하는 일 (What We Do) */}
      <section className="py-20 sm:py-24 bg-[#F2F0EB] border-t border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-semibold text-[#2D5A27] uppercase tracking-[0.2em] block">OUR ROLE & SERVICES</span>
            <h2 className="font-serif-kr text-3xl sm:text-4xl font-bold text-[#1A1A1A] italic">
              산지에서 시장까지, 농산물 유통의 중심에서 함께합니다
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 border border-[#E5E2D9] space-y-3 text-left">
              <div className="w-10 h-10 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="font-serif-kr font-bold text-lg text-[#1A1A1A]">산지 출하</h3>
              <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                생산자와 출하자의 농산물이 원활하게 시장에 진입할 수 있도록 전문 상담 및 출하 가이드를 지원합니다.
              </p>
            </div>

            <div className="bg-white p-8 border border-[#E5E2D9] space-y-3 text-left">
              <div className="w-10 h-10 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="font-serif-kr font-bold text-lg text-[#1A1A1A]">상품 거래</h3>
              <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                농산물의 신선도, 품질, 시장 상황을 정밀하게 검토하고 전문 경매를 통해 합리적인 거래를 진행합니다.
              </p>
            </div>

            <div className="bg-white p-8 border border-[#E5E2D9] space-y-3 text-left">
              <div className="w-10 h-10 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="font-serif-kr font-bold text-lg text-[#1A1A1A]">가격 형성</h3>
              <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                시장 수요와 공급 상황을 투명하게 반영하여 농산물이 공정하고 적절한 가치를 인정받을 수 있도록 형성합니다.
              </p>
            </div>

            <div className="bg-white p-8 border border-[#E5E2D9] space-y-3 text-left">
              <div className="w-10 h-10 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center font-bold text-sm">
                04
              </div>
              <h3 className="font-serif-kr font-bold text-lg text-[#1A1A1A]">시장 연결</h3>
              <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                생산자, 출하자, 중도매인, 구매자를 유기적으로 연결해 농산물이 필요한 곳으로 신속하게 이동하도록 유통합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 브랜드 가치 (Brand Values) */}
      <section className="py-20 sm:py-24 bg-[#FCFBF7] border-t border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-semibold text-[#2D5A27] uppercase tracking-[0.2em] block">BRAND VALUES</span>
            <h2 className="font-serif-kr text-3xl sm:text-4xl font-bold text-[#1A1A1A] italic">
              동화청과가 중요하게 생각하는 것
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="bg-[#F2F0EB] p-6 border border-[#E5E2D9] space-y-2 text-center">
              <div className="w-8 h-8 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-4 h-4 text-[#FCFBF7]" />
              </div>
              <h3 className="font-serif-kr font-bold text-base text-[#1A1A1A]">신뢰</h3>
              <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                정확한 정보와 책임 있는 거래로 오래 함께할 수 있는 관계를 만들어갑니다.
              </p>
            </div>

            <div className="bg-[#F2F0EB] p-6 border border-[#E5E2D9] space-y-2 text-center">
              <div className="w-8 h-8 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center mx-auto mb-3">
                <Scale className="w-4 h-4 text-[#FCFBF7]" />
              </div>
              <h3 className="font-serif-kr font-bold text-base text-[#1A1A1A]">공정</h3>
              <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                투명하고 공정한 거래를 통해 시장 참여자가 신뢰할 수 있는 유통 환경을 지향합니다.
              </p>
            </div>

            <div className="bg-[#F2F0EB] p-6 border border-[#E5E2D9] space-y-2 text-center">
              <div className="w-8 h-8 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-4 h-4 text-[#FCFBF7]" />
              </div>
              <h3 className="font-serif-kr font-bold text-base text-[#1A1A1A]">신선</h3>
              <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                농산물의 가장 기본적인 가치인 신선함을 중요하게 생각합니다.
              </p>
            </div>

            <div className="bg-[#F2F0EB] p-6 border border-[#E5E2D9] space-y-2 text-center">
              <div className="w-8 h-8 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center mx-auto mb-3">
                <Award className="w-4 h-4 text-[#FCFBF7]" />
              </div>
              <h3 className="font-serif-kr font-bold text-base text-[#1A1A1A]">전문성</h3>
              <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                가락시장 현장과 농산물에 대한 경험을 바탕으로 더 나은 거래를 만들어갑니다.
              </p>
            </div>

            <div className="bg-[#F2F0EB] p-6 border border-[#E5E2D9] space-y-2 text-center sm:col-span-2 lg:col-span-1">
              <div className="w-8 h-8 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center mx-auto mb-3">
                <Link className="w-4 h-4 text-[#FCFBF7]" />
              </div>
              <h3 className="font-serif-kr font-bold text-base text-[#1A1A1A]">연결</h3>
              <p className="text-xs text-[#6B6658] font-light leading-relaxed">
                생산자와 시장, 상품과 구매자를 연결하며 함께 성장하는 농산물 유통을 지향합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 엽채류 전문성 강조 섹션 (Leafy Greens Expertise) */}
      <section className="py-20 sm:py-24 bg-[#2D5A27] text-[#FCFBF7] border-t border-[#2D5A27]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#FCFBF7] bg-white/10 px-4 py-1.5 rounded-full border border-white/20 tracking-[0.25em] uppercase">
              <Leaf className="w-4 h-4 text-[#FCFBF7]" />
              <span>SPECIALIZED FOCUS | LEAFY GREENS</span>
            </div>

            <h2 className="font-serif-kr text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight italic">
              엽채류를 잘 아는 시장의 전문성
            </h2>

            <div className="space-y-4 font-sans text-sm sm:text-base text-[#E5E2D9] font-light leading-relaxed max-w-2xl mx-auto">
              <p>
                엽채류는 신선도와 상품 상태가 시장 가치에 큰 영향을 미치는 품목입니다.
              </p>
              <p>
                동화청과는 엽채류를 주력 품목으로 취급하며 상품의 특성과 시장 흐름을 가까운 현장에서 살피고 있습니다.
              </p>
              <p>
                신선한 농산물이 보다 안정적으로 거래될 수 있도록 현장 경험과 전문성을 바탕으로 산지와 시장을 연결합니다.
              </p>
            </div>

            <div className="pt-4 flex items-center justify-center gap-3">
              <div className="px-5 py-2 bg-white/10 border border-white/20 rounded-full text-xs text-[#FCFBF7]">
                배추 · 양배추 · 상추 · 시금치 · 깻잎 · 부추 · 청경채 · 쑥갓
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 & 9. 생산자·출하자 & 구매자·중도매인 메시지 */}
      <section className="py-20 sm:py-24 bg-[#FCFBF7] border-t border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 8. 생산자·출하자 메시지 */}
            <div className="bg-[#F2F0EB] p-8 sm:p-10 border border-[#E5E2D9] space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-[#2D5A27] uppercase tracking-[0.2em] block">FOR PRODUCERS & CONSIGNORS</span>
                <h3 className="font-serif-kr text-2xl font-bold text-[#1A1A1A]">
                  정성껏 키운 농산물의 가치가 제대로 전달되도록
                </h3>
                <div className="space-y-3 text-xs text-[#6B6658] font-light leading-relaxed">
                  <p>
                    생산자의 시간과 노력이 담긴 농산물이 시장에서 올바르게 평가받을 수 있도록 함께합니다.
                  </p>
                  <p>
                    동화청과는 공정한 거래와 신뢰를 바탕으로 산지와 오랫동안 함께 성장하는 파트너가 되고자 합니다.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E2D9]">
                <button
                  onClick={() => {
                    if (onOpenConsignment) onOpenConsignment();
                    else handleScrollTo('company-overview');
                  }}
                  className="px-6 py-3 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] text-xs font-semibold uppercase tracking-wider rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>출하 안내 보기</span>
                  <ArrowRight className="w-4 h-4 text-[#FCFBF7]" />
                </button>
              </div>
            </div>

            {/* 9. 구매자·중도매인 메시지 */}
            <div className="bg-[#F2F0EB] p-8 sm:p-10 border border-[#E5E2D9] space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-[#2D5A27] uppercase tracking-[0.2em] block">FOR BUYERS & WHOLESALERS</span>
                <h3 className="font-serif-kr text-2xl font-bold text-[#1A1A1A]">
                  좋은 상품과 시장 정보를 가까이에서
                </h3>
                <div className="space-y-3 text-xs text-[#6B6658] font-light leading-relaxed">
                  <p>
                    시장 상황을 빠르게 파악하고 필요한 농산물을 안정적으로 거래할 수 있도록 지원합니다.
                  </p>
                  <p>
                    채소부터 과일까지 다양한 농산물과 가락시장 현장의 생생한 정보를 연결합니다.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E2D9]">
                <button
                  onClick={() => handleScrollTo('products-section')}
                  className="px-6 py-3 bg-white hover:bg-[#E5E2D9] text-[#1A1A1A] border border-[#E5E2D9] text-xs font-semibold uppercase tracking-wider rounded-full transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>품목 정보 보기</span>
                  <ArrowRight className="w-4 h-4 text-[#2D5A27]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. 기업 메시지 (Corporate Message) */}
      <section className="py-16 sm:py-20 bg-[#F2F0EB] border-t border-[#E5E2D9] text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-block bg-[#2D5A27] text-[#FCFBF7] font-serif-kr text-xl sm:text-2xl lg:text-3xl font-bold px-6 py-3 italic">
            좋은 농산물, 바른 거래, 오래가는 신뢰
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#6B6658] font-light leading-relaxed max-w-2xl mx-auto pt-2">
            동화청과주식회사는 단순히 농산물을 거래하는 기업을 넘어 생산자와 구매자, 산지와 시장을 연결하는 신뢰받는 농산물 유통 파트너를 지향합니다.
          </p>
        </div>
      </section>

      {/* 11. 하단 CTA (Bottom CTA) */}
      <section className="py-20 sm:py-24 bg-[#2D5A27] text-[#FCFBF7] text-center border-t border-[#2D5A27]">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="font-serif-kr text-3xl sm:text-4xl lg:text-5xl font-bold italic">
            농산물의 신선한 가치를 동화청과와 함께 연결하세요
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#E5E2D9] font-light leading-relaxed">
            가락시장 현장에서 신뢰할 수 있는 농산물 거래와 유통을 만들어갑니다.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-sans">
            <button
              onClick={() => handleScrollTo('company-overview')}
              className="px-6 py-3.5 bg-white text-[#2D5A27] font-semibold uppercase tracking-wider rounded-full hover:bg-[#E5E2D9] transition-all cursor-pointer shadow-xs"
            >
              동화청과 소개
            </button>

            {onOpenConsignment && (
              <button
                onClick={onOpenConsignment}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-[#FCFBF7] border border-white/30 font-semibold uppercase tracking-wider rounded-full transition-all cursor-pointer"
              >
                출하 안내
              </button>
            )}

            {onOpenConsignment && (
              <button
                onClick={onOpenConsignment}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-[#FCFBF7] border border-white/30 font-semibold uppercase tracking-wider rounded-full transition-all cursor-pointer"
              >
                문의하기
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
