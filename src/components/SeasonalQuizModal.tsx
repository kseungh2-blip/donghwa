import React, { useState } from 'react';
import { QUIZ_QUESTIONS, SEASONAL_PRODUCE } from '../data/mockData';
import { SeasonalProduce } from '../types';
import { X, Sparkles, RotateCcw, Check, ArrowRight } from 'lucide-react';

interface SeasonalQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduceDetail: (produce: SeasonalProduce) => void;
}

export const SeasonalQuizModal: React.FC<SeasonalQuizModalProps> = ({
  isOpen,
  onClose,
  onSelectProduceDetail,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [isFinished, setIsFinished] = useState(false);

  if (!isOpen) return null;

  const handleSelectOption = (option: any) => {
    const updatedAnswers = { ...answers, [currentStep]: option };
    setAnswers(updatedAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsFinished(false);
  };

  // Compute matched produce based on quiz selection
  const matchedProduce = SEASONAL_PRODUCE[currentStep % SEASONAL_PRODUCE.length] || SEASONAL_PRODUCE[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
      <div className="relative w-full max-w-xl bg-[#FCFBF7] shadow-xl border border-[#E5E2D9] overflow-hidden p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#2D5A27] text-[#FCFBF7] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#FCFBF7]" />
            </div>
            <div>
              <h3 className="font-serif-kr font-bold text-lg text-[#1A1A1A] italic">
                나만의 제철 농산물 취향 테스트
              </h3>
              <p className="text-[10px] text-[#8C887D] uppercase tracking-wider">동화청과 1:1 제철 큐레이션</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-[#F2F0EB] rounded-full transition-colors text-[#6B6658] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isFinished ? (
          /* Quiz Steps */
          <div className="space-y-6 font-sans">
            <div className="flex items-center justify-between text-xs text-[#8C887D] uppercase tracking-widest">
              <span>질문 0{currentStep + 1} / 0{QUIZ_QUESTIONS.length}</span>
              <div className="flex items-center gap-1">
                {QUIZ_QUESTIONS.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1 rounded-full transition-all ${
                      idx === currentStep
                        ? 'w-6 bg-[#2D5A27]'
                        : idx < currentStep
                        ? 'w-2 bg-[#2D5A27]/50'
                        : 'w-2 bg-[#E5E2D9]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <h4 className="font-serif-kr font-bold text-xl text-[#1A1A1A] italic">
              {QUIZ_QUESTIONS[currentStep].question}
            </h4>

            <div className="space-y-3">
              {QUIZ_QUESTIONS[currentStep].options.map((opt, idx) => (
                <button
                  key={idx}
                  id={`quiz-opt-${currentStep}-${idx}`}
                  onClick={() => handleSelectOption(opt)}
                  className="w-full text-left p-4 bg-white hover:bg-[#2D5A27] hover:text-[#FCFBF7] rounded-none border border-[#E5E2D9] font-sans text-xs uppercase tracking-wider transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span>{opt.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#2D5A27] group-hover:text-[#FCFBF7] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Result View */
          <div className="space-y-6 text-center font-sans">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#2D5A27] bg-[#F2F0EB] px-3.5 py-1 rounded-full border border-[#E5E2D9] uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5 text-[#2D5A27]" /> YOUR PERFECT MATCH
            </div>

            <h4 className="font-serif-kr text-2xl font-bold text-[#1A1A1A] italic">
              고객님의 취향에 부합하는 명품 제철 농산물
            </h4>

            <div className="bg-white p-5 border border-[#E5E2D9] text-left flex flex-col sm:flex-row gap-4 items-center">
              <img
                src={matchedProduce.image}
                alt={matchedProduce.name}
                referrerPolicy="no-referrer"
                className="w-24 h-24 object-cover shrink-0 border border-[#E5E2D9]"
              />
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#2D5A27] uppercase tracking-wider">{matchedProduce.season}</span>
                <h5 className="font-serif-kr font-bold text-lg text-[#1A1A1A]">{matchedProduce.name}</h5>
                <p className="text-xs text-[#6B6658] line-clamp-2">{matchedProduce.description}</p>
                <p className="text-xs font-bold text-[#2D5A27] pt-1">
                  가락동 도매시세: {matchedProduce.estimatedAuctionPrice}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#F2F0EB] hover:bg-[#E5E2D9] text-[#1A1A1A] text-xs font-sans rounded-full transition-colors cursor-pointer border border-[#E5E2D9]"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#2D5A27]" />
                <span>다시 테스트</span>
              </button>

              <button
                id="quiz-btn-view-detail"
                onClick={() => {
                  onClose();
                  onSelectProduceDetail(matchedProduce);
                }}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-[#2D5A27] hover:bg-[#23481f] text-[#FCFBF7] text-xs font-sans uppercase tracking-wider rounded-full shadow-xs transition-all cursor-pointer"
              >
                <span>상세 큐레이션 보기</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FCFBF7]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
