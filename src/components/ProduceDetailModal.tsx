import React from 'react';
import { SeasonalProduce } from '../types';
import { X, Sparkles, MapPin, Award, CheckCircle2, PhoneCall, ShieldCheck, Thermometer } from 'lucide-react';

interface ProduceDetailModalProps {
  produce: SeasonalProduce | null;
  onClose: () => void;
  onRequestInquiry: (produceName: string) => void;
}

export const ProduceDetailModal: React.FC<ProduceDetailModalProps> = ({
  produce,
  onClose,
  onRequestInquiry,
}) => {
  if (!produce) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#FCFBF7] shadow-xl border border-[#E5E2D9] overflow-hidden max-h-[90vh] flex flex-col font-sans">
        {/* Close Button */}
        <button
          id="produce-modal-close"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full backdrop-blur-md transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Top Banner Image */}
          <div className="relative aspect-[16/9] overflow-hidden bg-[#F2F0EB]">
            <img
              src={produce.image}
              alt={produce.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6">
              <div className="text-white space-y-1">
                <span className="text-[10px] font-sans font-semibold text-[#FCFBF7] tracking-[0.2em] uppercase bg-[#2D5A27] px-3 py-1 rounded-full">
                  {produce.season}
                </span>
                <h3 className="font-serif-kr text-2xl sm:text-3xl font-bold italic">{produce.name}</h3>
                <p className="text-xs font-sans text-stone-300 uppercase tracking-wider">{produce.englishName}</p>
              </div>
            </div>
          </div>

          {/* Quick Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F2F0EB] p-4 border border-[#E5E2D9]">
            {produce.brix && (
              <div className="text-center p-2">
                <span className="text-[10px] font-sans text-[#8C887D] uppercase tracking-wider block">평균 당도</span>
                <span className="font-serif-kr font-bold text-lg text-[#2D5A27]">{produce.brix} Brix</span>
              </div>
            )}
            {produce.firmness && (
              <div className="text-center p-2">
                <span className="text-[10px] font-sans text-[#8C887D] uppercase tracking-wider block">육질/식감</span>
                <span className="font-serif-kr font-bold text-sm text-[#2D5A27]">{produce.firmness}</span>
              </div>
            )}
            <div className="text-center p-2">
              <span className="text-[10px] font-sans text-[#8C887D] uppercase tracking-wider block">예상 도매시세</span>
              <span className="font-serif-kr font-bold text-sm text-[#2D5A27]">{produce.estimatedAuctionPrice}</span>
            </div>
            <div className="text-center p-2">
              <span className="text-[10px] font-sans text-[#8C887D] uppercase tracking-wider block">품질 인증</span>
              <span className="font-serif-kr font-bold text-sm text-[#2D5A27] flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> 동화 보증
              </span>
            </div>
          </div>

          {/* Producer & Origin Info */}
          <div className="space-y-2">
            <h4 className="font-serif-kr font-bold text-lg text-[#1A1A1A] flex items-center gap-2 italic">
              <MapPin className="w-4 h-4 text-[#2D5A27]" /> 산지 및 출하 농가 정보
            </h4>
            <div className="bg-white p-4 border border-[#E5E2D9] text-xs font-sans space-y-1.5 text-[#6B6658]">
              <p><strong className="text-[#1A1A1A]">산지 주소:</strong> {produce.origin}</p>
              <p><strong className="text-[#1A1A1A]">대표 농부:</strong> {produce.farmerName}</p>
              <p className="pt-2 text-xs leading-relaxed text-[#6B6658] border-t border-[#E5E2D9]">
                {produce.description}
              </p>
            </div>
          </div>

          {/* Tasting Notes */}
          <div className="space-y-2">
            <h4 className="font-serif-kr font-bold text-lg text-[#1A1A1A] flex items-center gap-2 italic">
              <Sparkles className="w-4 h-4 text-[#2D5A27]" /> 테이스팅 & 풍미 노트
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {produce.tastingNotes.map((note, idx) => (
                <div
                  key={idx}
                  className="bg-white p-3 border border-[#E5E2D9] text-xs font-sans font-semibold text-[#2D5A27] flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selection & Storage Tips */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 border border-[#E5E2D9] space-y-1.5">
              <h5 className="font-bold text-xs text-[#2D5A27] flex items-center gap-1.5 uppercase tracking-wider">
                <Award className="w-4 h-4 text-[#2D5A27]" /> 좋은 농산물 고르는 법
              </h5>
              <p className="text-xs font-sans text-[#6B6658] leading-relaxed">{produce.selectionTip}</p>
            </div>

            <div className="bg-white p-4 border border-[#E5E2D9] space-y-1.5">
              <h5 className="font-bold text-xs text-[#2D5A27] flex items-center gap-1.5 uppercase tracking-wider">
                <Thermometer className="w-4 h-4 text-[#2D5A27]" /> 신선 보관 노하우
              </h5>
              <p className="text-xs font-sans text-[#6B6658] leading-relaxed">{produce.storageTip}</p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#F2F0EB] border-t border-[#E5E2D9] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs font-sans text-[#8C887D]">
            가락시장 경매 출하 및 중도매인 대량 구매 문의 가능
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2.5 bg-white hover:bg-[#FCFBF7] text-[#1A1A1A] font-sans text-xs border border-[#E5E2D9] transition-colors cursor-pointer rounded-full"
            >
              닫기
            </button>
            <button
              id="modal-btn-consignment"
              onClick={() => {
                onClose();
                onRequestInquiry(produce.name);
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] font-sans text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer rounded-full shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#FCFBF7]" />
              <span>이 품목 경매/출하 상담</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
