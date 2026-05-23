import React from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data';
import { FolderGit, ArrowUpRight, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

interface PortfolioProps {
  onSelectProject: (proj: Project) => void;
  selectedSkill: string | null;
}

export default function Portfolio({ onSelectProject, selectedSkill }: PortfolioProps) {
  // Highlight or filter based on selectedSkill if one exists!
  const processedProjects = PROJECTS.map((proj) => {
    const matchesSkill = selectedSkill ? proj.tags.includes(selectedSkill) : true;
    return { ...proj, matchesSkill };
  });

  return (
    <section
      id="portfolio"
      className="max-w-container-max mx-auto px-margin-mobile lg:px-gutter py-section-gap-md lg:py-section-gap-lg relative"
    >
      {/* Background decor */}
      <div className="absolute left-1/4 bottom-10 -z-10 w-80 h-80 bg-[#00e5ff]/5 rounded-full blur-[110px]" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="font-mono text-xs text-primary-container uppercase tracking-widest block mb-2">
          Hardware & Web Engineering
        </span>
        <h2 className="font-display text-3xl lg:text-5xl font-bold text-[#c3f5ff] mb-4">
          Portfolio
        </h2>
        <p className="font-sans text-lg text-on-surface-variant max-w-2xl">
          완성한 로봇 프로젝트와 웹앱 결과물을 소개합니다. 하드웨어 디자인, 모터 제어 알고리즘 및 풀스택 인터페이스까지 아우르는 쾌거를 경험해 보세요.
        </p>

        {selectedSkill && (
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs font-mono text-primary-container">
              Selected Filter:
            </span>
            <span className="text-xs font-mono px-3 py-1 bg-primary-container/20 border border-primary-container/40 text-primary-container rounded-full flex items-center gap-1.5 animate-pulse">
              <Cpu className="w-3.5 h-3.5" />
              {selectedSkill}
            </span>
          </div>
        )}
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {processedProjects.map((project, idx) => {
          // Card specific layouts: last card on wide monitors spans nicely
          const isLastCard = idx === 3;
          const gridColSpanClass = isLastCard
            ? 'lg:col-span-1 md:col-span-2'
            : '';

          return (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className={`glass-panel rounded-lg card-border overflow-hidden flex flex-col hover:-translate-y-2 transition-all duration-300 group ${gridColSpanClass} ${
                !project.matchesSkill ? 'opacity-40 saturate-[0.2] hover:opacity-100 hover:saturate-100' : 'opacity-100'
              } hover:border-primary-container/60`}
            >
              {/* Image banner with overlay and neon flash filter */}
              <div className="h-48 bg-surface-variant relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-luminosity group-hover:mix-blend-normal opacity-90 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Tech specifications index label */}
                <span className="absolute top-3 left-3 font-mono text-[9.5px] bg-background/95 border border-surface-variant/70 text-primary-container px-2 py-0.5 rounded backdrop-blur">
                  REV_0{idx + 1}
                </span>

                <div className="absolute inset-0 bg-surface/30 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
              </div>

              {/* Main Content Body */}
              <div className="p-6 flex flex-col flex-grow border-t border-[#112240] justify-between">
                <div>
                  <h3 className="font-display text-xl lg:text-2xl font-bold text-on-surface group-hover:text-primary transition-all duration-300 mb-2">
                    {project.title}
                  </h3>
                  
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4">
                  {/* Tags list */}
                  <div className="flex flex-wrap gap-1 mb-6">
                    {project.tags.map((tag) => {
                      const isActiveSkill = selectedSkill === tag;
                      return (
                        <span
                          key={tag}
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors duration-300 ${
                            isActiveSkill
                              ? 'bg-primary-container text-surface-container-lowest border-primary-container font-semibold'
                              : 'bg-surface-container-high text-on-surface-variant border-surface-variant/40'
                          }`}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>

                  {/* Dynamic detailed trigger button */}
                  <button
                    onClick={() => onSelectProject(project)}
                    className="w-full py-2.5 border border-primary-container text-primary-container rounded hover:bg-primary-container hover:text-surface-container-lowest transition-all hover:neon-glow font-mono text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>View Detail</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
