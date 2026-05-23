import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, MessageSquare, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PRESETS = [
  { q: 'CoSpace가 무엇인가요?', a: 'CoSpace Rescue는 가상 월드(시뮬레이터)와 실제 로봇 하드웨어가 융합된 실시간 인공지능 탐색 미션 구조 대회입니다. 센서 데이터 취득 및 실시간 좌표 계산 알고리즘 개발을 필요로 합니다.' },
  { q: '우승 경력이 궁금해요!', a: '2026 RoboCup Korea Open에서 CoSpace U12 부문 Super Team 우승(1위)을 차지하였으며, RoboCup Singapore Open에서는 특별 인플루언서상(Influencer Awards)을 획득하였습니다.' },
  { q: '어떤 핵심 스킬이 있나요?', a: 'C++ 코딩, 마이크로파이썬(Micro Python) 실시간 임베디드 제어, 블록형 제어 알고리즘 설계 및 대화형 디버깅 역량을 고루 갖추고 있습니다.' }
];

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    {
      sender: 'bot',
      text: '안녕! 나는 로봇 시리우스(Sirius) 가상 가이드야. 대회 참가나 내 보유 기술에 대해 무엇이든 편하게 물어봐!'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { sender: 'user', text }]);
    setInputVal('');

    // Generate response
    setTimeout(() => {
      let responseText = '질문해주셔서 감사합니다! 저는 모터 포트 구동과 수색 센서 제어에 정합된 실시간 제어 스레더입니다. 질문에 맞춰 포트폴리오의 "Experience"와 "Skills" 탭에서 상세 내용을 즉시 열람하실 수 있습니다.';
      
      const cleanText = text.toLowerCase();
      if (cleanText.includes('이름') || cleanText.includes('누구')) {
        responseText = '저는 로봇 자율주행 알고리즘을 설계하고 대회를 참가하는 로봇 꿈나무 시리우스입니다!';
      } else if (cleanText.includes('기능') || cleanText.includes('스킬') || cleanText.includes('기술')) {
        responseText = '저는 실시간 C++, Micro Python을 이용한 마이크로컨트롤러 제어 및 기계공학적 로봇 제작 역량을 가지고 있습니다.';
      } else if (cleanText.includes('cup') || cleanText.includes('대회') || cleanText.includes('수상')) {
        responseText = '2026 로보컵 코리아 오픈(CoSpace U12) 슈퍼팀 1위 우승 및 싱가포르 로보컵 오픈 인플루언서 수상이 대표적입니다.';
      } else if (cleanText.includes('cospace') || cleanText.includes('코스페이스')) {
        responseText = 'CoSpace는 디지털 트윈 방식의 시뮬레이터 프로그램과 실물 로봇을 연계하여 구조 경로 검색 및 제어를 평가하는 최고 난이도의 로봇 대회 종목입니다.';
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: responseText }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            className="w-80 h-[400px] glass-panel border border-primary-container/30 rounded-xl shadow-[0_0_30px_rgba(0,229,255,0.2)] flex flex-col overflow-hidden mb-3"
          >
            {/* Header banner */}
            <div className="bg-surface-container/70 p-4 border-b border-surface-variant/40 flex items-center justify-between relative">
              <div className="absolute top-0 left-0 w-12 h-[2px] bg-primary" />
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                <span className="font-mono text-xs text-primary-container font-semibold tracking-wider">
                  SIRIUS_AI GUIDEv1
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-surface-variant/40 text-on-surface-variant hover:text-primary rounded transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chats stream */}
            <div className="flex-grow p-4 space-y-3.5 overflow-y-auto max-h-[240px] text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-lg leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-primary-container/20 text-primary border border-primary-container/30 rounded-br-none'
                        : 'bg-surface-container-high/80 text-on-surface-variant border border-surface-variant/20 rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick action triggers */}
            <div className="px-4 py-2 bg-surface-container-lowest border-t border-surface-variant/20 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p.q)}
                  className="px-2.5 py-1 text-[10px] bg-surface-container border border-surface-variant/30 text-primary hover:border-primary-container transition-all rounded-full font-sans scroll-snap"
                >
                  {p.q}
                </button>
              ))}
            </div>

            {/* Input Form area */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputVal);
              }}
              className="p-3 bg-surface-container border-t border-surface-variant/40 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="질문을 기재해 보세요..."
                className="flex-grow bg-[#000d27] border border-surface-variant/30 rounded px-2.5 py-1.5 text-xs text-on-surface focus:outline-none focus:border-primary-container font-sans"
              />
              <button
                type="submit"
                className="p-1.5 bg-primary-container text-surface-container-lowest rounded hover:scale-105 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 px-4 py-3 bg-primary-container text-surface-container-lowest hover:bg-transparent hover:text-primary-container hover:border-primary-container border border-primary-container rounded-full shadow-[0_0_20px_rgba(0,229,255,0.45)] transition-all duration-300 font-mono text-xs font-semibold cursor-pointer"
          >
            <Bot className="w-4 h-4 text-surface-container-lowest hover:text-primary-container animate-pulse" />
            <span>SIRIUS_HUD GUIDELINE</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
