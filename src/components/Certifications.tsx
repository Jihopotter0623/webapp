import React from 'react';
import { CERTIFICATIONS } from '../data';
import { Trophy, Award, Landmark, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="max-w-container-max mx-auto px-margin-mobile lg:px-gutter py-section-gap-md relative overflow-hidden"
    >
      <div className="absolute right-10 bottom-0 -z-10 w-72 h-72 bg-primary-container/10 rounded-full blur-[90px]" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="font-mono text-xs text-primary-container uppercase tracking-widest block mb-2">
          Laurels & Recognition
        </span>
        <h2 className="font-display text-3xl lg:text-5xl font-bold text-[#c3f5ff] mb-4">
          Certifications & Awards
        </h2>
        <p className="font-sans text-lg text-on-surface-variant max-w-2xl">
          로봇 대회 참가 및 공식 수상 내역을 정리했습니다. 글로벌 무대에서 입증한 최상위 디버깅 및 자율주행 알고리즘 역량입니다.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CERTIFICATIONS.map((cert, idx) => {
          const isRoboCupKorea = cert.title.includes('Korea');

          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="glass-panel p-6 rounded-lg card-border flex flex-col sm:flex-row items-start gap-4 hover:neon-glow transition-all duration-300 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container/5 rounded-full blur-xl group-hover:bg-primary-container/10 transition-colors duration-500" />

              {/* Icon Container with background glow */}
              <div className="p-3 bg-primary-container/10 rounded-lg border border-primary-container/30 text-primary-container group-hover:bg-primary-container/20 group-hover:border-primary-container/50 transition-all duration-300 self-start">
                {isRoboCupKorea ? (
                  <Trophy className="w-8 h-8 text-primary shadow-lg" />
                ) : (
                  <Award className="w-8 h-8 text-primary shadow-lg" />
                )}
              </div>

              <div className="space-y-2 flex-grow">
                <h3 className="font-display text-lg lg:text-xl font-bold text-on-surface group-hover:text-primary-container transition-all duration-300 leading-tight">
                  {cert.title}
                </h3>
                
                <p className="font-mono text-sm text-primary-container tracking-wide font-medium">
                  {cert.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-on-surface-variant pt-2 border-t border-surface-variant/20 mt-2">
                  <span className="flex items-center gap-1">
                    <Landmark className="w-3.5 h-3.5 text-primary/60" />
                    {cert.organization}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-primary/60" />
                    {cert.year}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
