import { motion } from 'framer-motion';
import {
  CircuitBoard,
  Cpu,
  Gauge,
  Rocket,
  Wifi,
  Zap,
} from 'lucide-react';
import {
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from '../../lib/motion';
import type { ExpertiseArea } from '../../types/portfolio';
import { Container } from '../layout/Container';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';

const ICON_MAP = {
  Cpu,
  CircuitBoard,
  Zap,
  Wifi,
  Gauge,
  Rocket,
};

export interface ExpertiseSectionProps {
  items: ExpertiseArea[];
  onSelectDiscipline?: (discipline: ExpertiseArea) => void;
}

/**
 * Technical skills and engineering disciplines preview across all six focus areas.
 */
export function ExpertiseSection({
  items,
  onSelectDiscipline,
}: ExpertiseSectionProps) {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <Container>
        <SectionHeader
          index="02"
          title="Technical Skills Preview"
          description="Core engineering capabilities spanning firmware, printed circuit design, connected monitoring nodes, validation workflows, and aerospace systems."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainerVariants}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch"
        >
          {items.map((item) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <motion.div
                key={item.id}
                variants={staggerItemVariants}
                className="flex"
              >
                <Card
                  interactive
                  className="flex flex-col justify-between w-full group cursor-pointer bg-white"
                  onClick={
                    onSelectDiscipline
                      ? () => onSelectDiscipline(item)
                      : undefined
                  }
                  role={onSelectDiscipline ? 'button' : undefined}
                  tabIndex={onSelectDiscipline ? 0 : undefined}
                  onKeyDown={
                    onSelectDiscipline
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectDiscipline(item);
                          }
                        }
                      : undefined
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB] transition-colors group-hover:border-[#2563EB]/40 group-hover:bg-[#EFF6FF]">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#64748B]">
                        {item.index}
                      </span>
                    </div>

                    <CardHeader>
                      <CardTitle className="group-hover:text-[#2563EB] transition-colors">
                        {item.title}
                      </CardTitle>
                      <CardDescription>{item.summary}</CardDescription>
                    </CardHeader>
                  </div>

                  {/* Clean unboxed skill separators */}
                  <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-[#475569]">
                    {item.focusAreas.map((focus, idx) => (
                      <span key={focus} className="inline-flex items-center gap-2.5">
                        <span>{focus}</span>
                        {idx < item.focusAreas.length - 1 ? (
                          <span className="text-[#CBD5E1]" aria-hidden="true">
                            ·
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
