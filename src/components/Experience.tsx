import React, { useState } from 'react';
import { EXPERIENCES } from '../data';
import { Calendar, User, Users, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

export default function Experience() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="experience"
      className="max-w-container-max mx-auto px-margin-mobile lg:px-gutter py-section-gap-md relative overflow-hidden"
    >
      {/* Background radial highlight */}
      <div className="absolute right-0 top-1/2 -z-10 w-96 h-96 bg-primary-container/5 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="font-mono text-xs text-primary-container uppercase tracking-widest block mb-2">
          Milestones & Activities
        </span>
        <h2 className="font-display text-3xl lg:text-5xl font-bold text-[#c3f5ff] mb-4">
          Experience
        </h2>
        <p className="font-sans text-lg text-on-surface-variant max-w-2xl">
          로봇 수업과 프로젝트를 통해 경험한 활동들을 정리했습니다. 카드를 확인하고 각 프로젝트와 대회 역할을 탐색해 보세요.
        </p>
      </motion.div>

      <div className="relative pl-6 lg:pl-0 mt-16">
        {/* Timeline Line for Desktop */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-primary-container/50 via-surface-variant to-primary-container/20 -translate-x-1/2" />
        
        {/* Mobile timeline line */}
        <div className="lg:hidden absolute left-0 top-0 bottom-0 w-[1px] bg-primary-container/50" />

        <div className="space-y-12">
          {EXPERIENCES.map((exp, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative"
              >
                {/* Timeline Dots */}
                {/* Desktop view dots */}
                <div
                  className={`hidden lg:block absolute top-6 w-4 h-4 rounded-full bg-surface border-2 transition-all duration-300 ${
                    hoveredId === exp.id
                      ? 'border-primary-container scale-125 shadow-[0_0_15px_rgba(0,229,255,0.8)]'
                      : 'border-surface-variant scale-100 shadow-[0_0_8px_rgba(0,0,0,0.5)]'
                  } ${isEven ? 'right-1/2 translate-x-1/2' : 'left-1/2 -translate-x-1/2'} z-20`}
                />

                {/* Mobile view dots */}
                <div
                  className={`lg:hidden absolute left-0 top-6 w-3 h-3 rounded-full bg-surface border-2 -translate-x-1/2 transition-all duration-300 ${
                    hoveredId === exp.id
                      ? 'border-primary-container scale-125 shadow-[0_0_12px_rgba(0,229,255,0.8)]'
                      : 'border-surface-variant'
                  } z-20`}
                />

                {/* Staggered Grid Container */}
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8`}>
                  {/* Container placement based on Even/Odd */}
                  <div className={`${isEven ? 'lg:pr-12' : 'lg:order-2 lg:pl-12'}`}>
                    <div
                      onMouseEnter={() => setHoveredId(exp.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="glass-panel p-6 rounded-lg card-border hover:neon-glow transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
                    >
                      {/* Timeline Year Indicator */}
                      <div className="flex items-center justify-between mb-3 border-b border-surface-variant/30 pb-3">
                        <span className="flex items-center gap-2 font-mono text-xs text-primary-container bg-primary-container/10 px-2.5 py-1 rounded">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.year}
                        </span>
                        
                        {(exp.role || exp.team) && (
                          <span className="font-mono text-[11px] text-on-surface-variant">
                            {exp.team ? `Team: ${exp.team}` : ''}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl lg:text-2xl font-bold text-on-surface group-hover:text-primary-container transition-colors duration-300 mb-3">
                        {exp.title}
                      </h3>
                      
                      <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Display Extra Metadata Details */}
                      {(exp.role || exp.tags) && (
                        <div className="space-y-3 mt-4 pt-4 border-t border-surface-variant/20">
                          {exp.role && (
                            <div className="flex items-center gap-2 text-xs text-primary">
                              <User className="w-3.5 h-3.5" />
                              <span className="font-mono">{exp.role}</span>
                            </div>
                          )}

                          {exp.tags && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {exp.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[10px] font-mono bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded border border-surface-variant/40"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Empty side for layout spacing on large screens */}
                  <div className="hidden lg:block" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
