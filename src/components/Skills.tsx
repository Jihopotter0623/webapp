import React, { useState } from 'react';
import { SKILLS } from '../data';
import { Cpu, Terminal, Sparkles, Code2, Hammer, BrainCircuit } from 'lucide-react';
import { motion } from 'motion/react';

// Help descriptions for each skill to make it highly informative and interactive!
const SKILL_DETAILS: Record<string, { desc: string; category: string; icon: any }> = {
  'C Coding': {
    desc: 'Arduino, STM32 등 임베디드 코어로 고성능 실시간 제어 스레드 작성',
    category: 'Software',
    icon: Code2
  },
  'Micro Python Coding': {
    desc: 'Raspberry Pi Pico 및 무인 센서 퓨전 처리를 위한 실시간 스크립팅',
    category: 'Software',
    icon: Terminal
  },
  'Block Coding': {
    desc: 'Scratch, LEGO Mindstorms 및 RoboCup 가상 시뮬레이션을 위한 조립 블록 로직 설계',
    category: 'Software',
    icon: Cpu
  },
  'Robot Building': {
    desc: 'DC/Servo 구동 메커니즘, 초음파 센서 마운트, 바디 및 브래킷 프레임 조립',
    category: 'Hardware',
    icon: Hammer
  },
  'Problem Solving': {
    desc: '대회 현장의 예측할 수 없는 노이즈와 마찰력 변화, 실시간 디버거 추적 및 캘리브레이션',
    category: 'Methodology',
    icon: BrainCircuit
  },
  'Teamwork': {
    desc: '대회 기획, 프로그래머와 엔지니어 기구 제작의 원활한 피드백 유치',
    category: 'Core',
    icon: Sparkles
  },
  'PPT Presentation': {
    desc: '팀의 로봇 아이디어 및 수상 경력 어필을 위한 인체공학적 피치 덱 시각화',
    category: 'Communication',
    icon: Sparkles
  },
  'Instruction Making': {
    desc: '실제 다른 보조 학생들이 조립할 수 있는 스텝 가이드 및 블록 소프트웨어 지침서 제작',
    category: 'Communication',
    icon: Sparkles
  }
};

interface SkillsProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export default function Skills({ selectedSkill, onSelectSkill }: SkillsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'software' | 'hardware' | 'other'>('all');

  const filteredSkills = SKILLS.filter((skill) => {
    if (activeTab === 'all') return true;
    const details = SKILL_DETAILS[skill];
    if (!details) return true;
    if (activeTab === 'software') return details.category === 'Software';
    if (activeTab === 'hardware') return details.category === 'Hardware';
    return details.category !== 'Software' && details.category !== 'Hardware';
  });

  return (
    <section
      id="skills"
      className="max-w-container-max mx-auto px-margin-mobile lg:px-gutter py-section-gap-md relative overflow-hidden"
    >
      <div className="absolute left-0 top-0 -z-10 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />

      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
        <div>
          <span className="font-mono text-xs text-primary-container uppercase tracking-widest block mb-2">
            Technical Stack
          </span>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-[#c3f5ff] mb-4">
            Skills
          </h2>
          <p className="font-sans text-lg text-on-surface-variant max-w-2xl">
            로봇 프로젝트를 진행하며 배운 기술과 역량입니다. 탭을 선택하고 스킬을 클릭하여 세부 기술 명세서와 핵심 성과를 확인해 기여도를 확인해보세요.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-2 p-1 bg-surface-container-high/60 border border-surface-variant/40 rounded-lg self-start">
          {(['all', 'software', 'hardware', 'other'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-primary-container text-surface-container-lowest font-medium shadow-[0_0_12px_rgba(0,229,255,0.4)]'
                  : 'text-on-surface-variant hover:text-primary-container'
              }`}
            >
              {tab === 'other' ? 'Method & Soft' : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of skill badges and detailed view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Badge clickers */}
        <div className="lg:col-span-7 flex flex-wrap gap-3.5 justify-center lg:justify-start">
          {filteredSkills.map((skill, idx) => {
            const isSelected = selectedSkill === skill;
            const details = SKILL_DETAILS[skill];
            const SkillIcon = details?.icon || Code2;

            return (
              <motion.button
                key={skill}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectSkill(isSelected ? null : skill)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-full border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-container text-surface-container-lowest border-primary-container shadow-[0_0_20px_rgba(0,229,255,0.5)] font-semibold'
                    : 'bg-primary-container/10 border-primary-container/30 text-primary-container hover:bg-primary-container/20 hover:border-primary-container'
                }`}
              >
                <SkillIcon className="w-4 h-4" />
                <span className="font-mono text-xs">{skill}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Right column: HUD details monitor */}
        <div className="lg:col-span-5">
          <div className="glass-panel p-6 rounded-lg card-border neon-glow relative overflow-hidden min-h-[180px] flex flex-col justify-between">
            {/* HUD Corner Elements */}
            <div className="absolute top-2 right-2 font-mono text-[9px] text-primary-container opacity-40">
              HUD_MONITOR_SIRIUS
            </div>
            
            {selectedSkill ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-surface-variant/30 pb-3">
                  <div className="w-2.5 h-2.5 bg-primary-container rounded-full animate-ping" />
                  <span className="font-mono text-xs text-primary-container uppercase tracking-widest">
                    {SKILL_DETAILS[selectedSkill]?.category || 'Core Capability'}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#c3f5ff]">
                  {selectedSkill}
                </h3>
                
                <p className="font-sans text-sm text-on-surface leading-relaxed">
                  {SKILL_DETAILS[selectedSkill]?.desc || '로봇 기술 실무 프로젝트 적용 완료.'}
                </p>

                <div className="text-[10px] font-mono text-primary-container bg-primary-container/10 px-2 py-1.5 rounded inline-block">
                  🎯 클릭된 스킬로 자동 포트폴리오 추천 완료!
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-8 text-on-surface-variant space-y-3">
                <Sparkles className="w-8 h-8 text-primary-container/40 animate-pulse" />
                <p className="font-sans text-sm">위 스킬 캡슐을 하나 클릭해 기여 역량을 자세히 살펴보세요.</p>
                <p className="font-mono text-[10px] opacity-60">Status: Waiting Input_</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
