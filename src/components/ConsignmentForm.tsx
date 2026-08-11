import React, { useState, useEffect } from 'react';
import { ConsignmentInquiry } from '../types';
import { X, PhoneCall, Send, CheckCircle2, Building, ShieldCheck } from 'lucide-react';

interface ConsignmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduceName?: string;
}

export const ConsignmentForm: React.FC<ConsignmentFormProps> = ({
  isOpen,
  onClose,
  initialProduceName = '',
}) => {
  const [formData, setFormData] = useState<ConsignmentInquiry>({
    farmerName: '',
    phone: '',
    produceName: initialProduceName,
    region: '',
    estimatedQuantity: '',
    preferredAuctionDate: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProduceName) {
      setFormData((prev) => ({ ...prev, produceName: initialProduceName }));
    }
  }, [initialProduceName]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.farmerName || !formData.phone || !formData.produceName) {
      alert('성함, 연락처, 품목명 필수 항목을 작성해 주세요.');
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      farmerName: '',
      phone: '',
      produceName: '',
      region: '',
      estimatedQuantity: '',
      preferredAuctionDate: '',
      notes: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
      <div className="relative w-full max-w-2xl bg-[#FCFBF7] shadow-xl border border-[#E5E2D9] overflow-hidden p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center">
              <PhoneCall className="w-4 h-4 text-[#FCFBF7]" />
            </div>
            <div>
              <h3 className="font-serif-kr font-bold text-xl text-[#1A1A1A] italic">
                가락동 출하 상담 & 경매 신청
              </h3>
              <p className="text-xs text-[#8C887D]">
                전국 산지 출하 농가 및 생산자 단체를 위한 1:1 맞춤 경매 상담
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-[#F2F0EB] rounded-full transition-colors text-[#6B6658] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4 font-sans">
            <div className="bg-[#F2F0EB] p-3 border border-[#E5E2D9] text-xs text-[#2D5A27] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2D5A27] shrink-0" />
              <span>
                상담 접수 즉시 해당 품목 담당 수석 경매사가 30분 이내 직통 전화로 연락드립니다.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">
                  출하자 성함 / 농가명 <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 김동화 (영천 선창농원)"
                  value={formData.farmerName}
                  onChange={(e) => setFormData({ ...formData, farmerName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2D9] text-xs font-sans focus:outline-none focus:border-[#2D5A27]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">
                  연락처 <span className="text-rose-600">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="010-0000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2D9] text-xs font-sans focus:outline-none focus:border-[#2D5A27]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">
                  출하 품목명 <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 샤인머스캣, 설향딸기, 사과"
                  value={formData.produceName}
                  onChange={(e) => setFormData({ ...formData, produceName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2D9] text-xs font-sans focus:outline-none focus:border-[#2D5A27]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">생산 산지 (지역)</label>
                <input
                  type="text"
                  placeholder="예: 경북 영천시, 충남 논산시"
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2D9] text-xs font-sans focus:outline-none focus:border-[#2D5A27]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">예상 물량 (상자/톤)</label>
                <input
                  type="text"
                  placeholder="예: 200상자 (약 1톤)"
                  value={formData.estimatedQuantity}
                  onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2D9] text-xs font-sans focus:outline-none focus:border-[#2D5A27]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">희망 경매 상장일</label>
                <input
                  type="date"
                  value={formData.preferredAuctionDate}
                  onChange={(e) => setFormData({ ...formData, preferredAuctionDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2D9] text-xs font-sans focus:outline-none focus:border-[#2D5A27]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">상담 요청 사항</label>
              <textarea
                rows={3}
                placeholder="농산물 등급, 포장재 지원, 가락동 하차 상담 등 문의사항을 자유롭게 작성해 주세요."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2D9] text-xs font-sans focus:outline-none focus:border-[#2D5A27]"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#F2F0EB] hover:bg-[#E5E2D9] text-[#1A1A1A] font-sans text-xs border border-[#E5E2D9] rounded-full transition-colors cursor-pointer"
              >
                취소
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] font-sans text-xs uppercase tracking-wider rounded-full shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-[#FCFBF7]" />
                <span>출하 상담 신청하기</span>
              </button>
            </div>
          </form>
        ) : (
          /* Submission Confirmation */
          <div className="text-center py-8 space-y-4 font-sans">
            <div className="w-16 h-16 bg-[#2D5A27] text-[#FCFBF7] rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h4 className="font-serif-kr font-bold text-2xl text-[#1A1A1A] italic">
                출하 상담 접수가 완료되었습니다
              </h4>
              <p className="text-xs text-[#6B6658]">
                {formData.farmerName} 고객님, 동화청과 전문 경매사가 30분 이내 안내드리겠습니다.
              </p>
            </div>

            <div className="bg-white p-4 border border-[#E5E2D9] text-xs text-left max-w-md mx-auto space-y-1 text-[#6B6658]">
              <p><strong className="text-[#1A1A1A]">접수 품목:</strong> {formData.produceName}</p>
              <p><strong className="text-[#1A1A1A]">연락처:</strong> {formData.phone}</p>
              <p><strong className="text-[#1A1A1A]">상담 직통 대표전화:</strong> 02-3435-0000</p>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] font-sans text-xs uppercase tracking-wider rounded-full transition-colors cursor-pointer"
            >
              확인 및 창 닫기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
