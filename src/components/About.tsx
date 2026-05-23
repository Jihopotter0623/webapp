import React from 'react';
import { Rocket, ShieldAlert, Cpu, Heart, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section
      id="about"
      className="max-w-container-max mx-auto px-margin-mobile lg:px-gutter py-section-gap-md lg:py-section-gap-lg overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Copywriting */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Online system banner */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-container"></span>
            </span>
            <span className="font-mono text-xs text-primary-container tracking-widest uppercase">
              System Status: Online
            </span>
          </div>

          <h1 className="font-display text-4xl lg:text-6xl font-extrabold text-[#9cf0ff] tracking-tight leading-none">
            Building robot,{' '}
            <span className="block mt-1 text-primary-container typing-cursor">
              and coding
            </span>
          </h1>

          <p className="font-sans text-xl lg:text-2xl text-on-surface font-medium leading-relaxed">
            로봇을 만들고, 코딩을 하는 과정을 소개
          </p>

          <div className="glass-panel p-6 rounded-lg card-border neon-glow relative overflow-hidden group hover:border-primary-container/40 transition-all duration-500">
            {/* Pulsing light effect on boundary */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-60"></div>

            <p className="text-on-surface-variant font-sans text-[16px] lg:text-[18px] leading-relaxed mb-6">
              저는 로봇을 만들고 코딩하며 문제를 해결하는 것을 좋아합니다. 센서와 모터를
              활용해 로봇이 스스로 움직이도록 만드는 과정에 관심이 있습니다. 실패한 로봇을 다시
              수정하고 테스트하면서 더 나은 해결 방법을 찾는 과정을 배우고 있습니다.
            </p>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-3 px-4 py-2.5 bg-primary-container/10 border border-primary-container/30 rounded-full text-primary-container font-mono text-xs transition-colors duration-300"
            >
              <Rocket className="w-4 h-4 text-primary-container animate-bounce" />
              <span>Goal: 앞으로 로봇을 많이 만들면서 창의력을 키우겠다.</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side: Showcase Image with UI Accents */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[4/3] lg:h-full min-h-[350px] lg:min-h-[420px] rounded-xl overflow-hidden card-border neon-glow group"
        >
          {/* Scanning Line overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary-container/10 via-transparent to-transparent h-1 w-full animate-[scan_6s_linear_infinite] pointer-events-none z-10" />

          {/* Holographic text HUD elements */}
          <div className="absolute top-4 left-4 z-20 font-mono text-[10px] text-primary/70 bg-surface/80 px-2 py-1 rounded border border-primary/20 backdrop-blur">
            SYS_ARM_LINK_ID: 0x902F
          </div>
          <div className="absolute top-4 right-4 z-20 font-mono text-[10px] text-green-400 bg-surface/80 px-2 py-1 rounded border border-green-500/20 backdrop-blur flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
            TELEMETRY: GOOD
          </div>

          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuASPRtFDU8aZXWbn4oFM_o4o_MbkWfZAX1OVdMfygN7ptx8SjNvG4t5PcJHYeQr5zucY7f0Ggzz1n7M8m_MhIucR3rpcwVP2PzYlfdv7vE1T8Xv7MkiJcqYA28qLcGdotFqdTY_CJa-nYJL6Ygy6LC3qbA_4aqXQPU5CFyQv8PtTdxzkHP72D6b7ZFGieKKjve9LOu_R2aNlxjJIkmVAmGG64cR6C4wld4Czz97WVHs9YkbAnq9613LXVgEqnyh5homimfem9ziSc4X"
            alt="Robot coding illustration"
            className="w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-700 ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60 pointer-events-none" />

          {/* Floating UI Grid indicator */}
          <div className="absolute bottom-4 left-4 right-4 z-20 bg-surface/80 border border-surface-variant p-3 rounded-lg backdrop-blur flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-primary" />
              <span className="font-mono text-xs text-on-surface">Sirius_V1 CoSpace Rescue Motor Ready</span>
            </div>
            <span className="font-mono text-[10px] text-primary">100% Core</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
