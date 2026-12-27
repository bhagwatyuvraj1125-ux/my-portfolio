import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CircuitBoard, Code2, Cpu, Gauge } from 'lucide-react';
import { cn } from '../../lib/cn';
import {
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from '../../lib/motion';
import type { SkillCategory, SkillCategoryId } from '../../types/portfolio';
import { Container } from '../layout/Container';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';

const CATEGORY_ICONS = {
  Cpu,
  CircuitBoard,
  Gauge,
  Code2,
};

export interface SkillsSectionProps {
  categories: SkillCategory[];
}

/**
 * Categorized Technical Skills section.
 * Displays real requested skills without invented proficiency percentages or certifications.
 */
export function SkillsSection({ categories }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId | 'all'>('all');

  const visibleCategories = useMemo(() => {
    if (selectedCategory === 'all') return categories;
    return categories.filter((category) => category.id === selectedCategory);
  }, [categories, selectedCategory]);

  return (
    <section
      id="skills"
      className="scroll-mt-16 py-24 sm:py-28 border-b border-[#E2E8F0] bg-white"
    >
      <Container>
        <SectionHeader
          index="02"
          title="Technical Skills"
          description="Capabilities organized across embedded systems, electronics, hardware validation testing, and software engineering—without arbitrary scores or percentages."
        />

        {/* Functional category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-10 flex items-center gap-1.5 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'min-h-[38px] px-4 py-1.5 rounded-md text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border',
              selectedCategory === 'all'
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
            )}
          >
            All Categories
          </button>
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'min-h-[38px] px-4 py-1.5 rounded-md text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border',
                  isSelected
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                )}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Categorized skill cards */}
        <motion.div
          key={selectedCategory}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainerVariants}
          className={cn(
            'mt-8 grid grid-cols-1 gap-6 items-stretch',
            visibleCategories.length === 1 ? 'max-w-3xl' : 'md:grid-cols-2'
          )}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            return (
              <motion.div
                key={category.id}
                variants={staggerItemVariants}
                className="flex"
              >
                <Card
                  interactive
                  padding="lg"
                  className="flex flex-col justify-between w-full group"
                >
                  <div>
                    {/* Card top row: minimal line icon + editorial index */}
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB] transition-colors group-hover:border-[#2563EB]/40 group-hover:bg-[#EFF6FF]">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#64748B]">
                        {category.index} · {category.skills.length} items
                      </span>
                    </div>

                    <CardHeader>
                      <CardTitle className="text-xl">{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </CardHeader>
                  </div>

                  {/* Structured hairline skill list (zero pills, zero fake % bars) */}
                  <ul
                    className="mt-7 pt-5 border-t border-[#E2E8F0] grid grid-cols-1 gap-x-6 gap-y-0 sm:grid-cols-2"
                    aria-label={`${category.title} skills`}
                  >
                    {category.skills.map((skill, idx) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between gap-3 py-2.5 border-b border-[#F1F5F9] text-[14.5px] font-medium text-[#0F172A]"
                      >
                        <span>{skill}</span>
                        <span className="font-mono tabular-nums text-[11.5px] text-[#64748B]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
