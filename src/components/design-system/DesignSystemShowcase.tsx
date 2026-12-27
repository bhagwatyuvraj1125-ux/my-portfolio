import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import {
  COLOR_TOKENS,
  SPACING_SCALE,
  TYPE_SPECIMENS,
} from '../../config/designTokens';
import { PROJECT_ARCHITECTURE } from '../../config/site';
import { cn } from '../../lib/cn';
import { MICRO_TRANSITION } from '../../lib/motion';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/Card';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionHeader } from '../ui/SectionHeader';

type DesignSystemTab = 'colors' | 'typography' | 'components' | 'architecture';

const TABS: { id: DesignSystemTab; label: string }[] = [
  { id: 'colors', label: 'Color Palette' },
  { id: 'typography', label: 'Typography' },
  { id: 'components', label: 'UI Components' },
  { id: 'architecture', label: 'Project Structure' },
];

export function DesignSystemShowcase() {
  const [activeTab, setActiveTab] = useState<DesignSystemTab>('colors');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [sampleClickCount, setSampleClickCount] = useState(0);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((current) => (current === hex ? null : current));
      }, 1600);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <section
      id="design-system"
      className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <Container>
        <SectionHeader
          index="03"
          title="Design System and Architecture"
          description="Shared visual tokens, typographic scale, reusable UI primitives, and folder layout powering the minimal engineering theme."
        />

        {/* Interactive tab selector */}
        <div
          role="tablist"
          aria-label="Design system sections"
          className="mt-10 flex items-center gap-1 p-1 w-fit max-w-full overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative min-h-[38px] px-4 py-1.5 rounded-md text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                  isActive
                    ? 'text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="designSystemActiveTab"
                    transition={MICRO_TRANSITION}
                    className="absolute inset-0 rounded-md bg-[#2563EB]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {activeTab === 'colors' ? (
              <motion.div
                key="colors"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={MICRO_TRANSITION}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {COLOR_TOKENS.map((token) => {
                  const isCopied = copiedHex === token.hex;
                  return (
                    <button
                      key={token.variable}
                      type="button"
                      onClick={() => handleCopyHex(token.hex)}
                      className="text-left rounded-lg border border-[#E2E8F0] bg-white p-4 hover:border-[#CBD5E1] transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                    >
                      <div
                        className="h-16 w-full rounded-md border border-[#E2E8F0]"
                        style={{ backgroundColor: token.hex }}
                        aria-hidden="true"
                      />
                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-[#0F172A]">
                          {token.name}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums text-xs text-[#64748B] group-hover:text-[#2563EB] transition-colors">
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3 opacity-70" aria-hidden="true" />
                              {token.hex}
                            </>
                          )}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
                        {token.group} · {token.usage}
                      </p>
                    </button>
                  );
                })}
              </motion.div>
            ) : null}

            {activeTab === 'typography' ? (
              <motion.div
                key="typography"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={MICRO_TRANSITION}
                className="flex flex-col gap-6"
              >
                <Card padding="none" className="divide-y divide-[#E2E8F0] overflow-hidden bg-white">
                  {TYPE_SPECIMENS.map((specimen) => (
                    <div
                      key={specimen.role}
                      className="p-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-baseline"
                    >
                      <div className="lg:col-span-4 flex flex-col gap-1">
                        <span className="font-display text-sm font-semibold text-[#0F172A]">
                          {specimen.role}
                        </span>
                        <span className="font-mono text-xs text-[#64748B] tabular-nums">
                          {specimen.fontFamily} · {specimen.weightLabel}
                        </span>
                        <span className="font-mono text-xs text-[#64748B] tabular-nums">
                          {specimen.sizeLabel} · {specimen.trackingLabel}
                        </span>
                      </div>
                      <div className="lg:col-span-8">
                        <p className={specimen.className}>{specimen.sample}</p>
                      </div>
                    </div>
                  ))}
                </Card>

                <Card padding="md" className="bg-white">
                  <h3 className="font-display text-base font-semibold text-[#0F172A] mb-4">
                    Spacing Scale
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {SPACING_SCALE.map((step) => (
                      <div
                        key={step.token}
                        className="flex items-center justify-between gap-4 py-2 border-b border-[#F1F5F9] last:border-b-0"
                      >
                        <div className="flex flex-col">
                          <span className="font-mono text-xs text-[#2563EB] tabular-nums">
                            {step.token} ({step.px}px)
                          </span>
                          <span className="text-xs text-[#64748B]">{step.note}</span>
                        </div>
                        <span
                          className="h-2.5 rounded-xs bg-[#2563EB] shrink-0"
                          style={{ width: `${step.px}px` }}
                          aria-hidden="true"
                        />
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ) : null}

            {activeTab === 'components' ? (
              <motion.div
                key="components"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={MICRO_TRANSITION}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12"
              >
                {/* Button primitives */}
                <Card className="lg:col-span-7 flex flex-col justify-between bg-white">
                  <CardHeader>
                    <CardTitle>Button Variants</CardTitle>
                    <CardDescription>
                      Single-line interactive controls with crisp rectangular geometry and accessible focus rings.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <Button
                        variant="primary"
                        rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                        onClick={() => setSampleClickCount((c) => c + 1)}
                      >
                        Primary Action
                      </Button>
                      <Button
                        variant="secondary"
                        leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
                        onClick={() => setSampleClickCount((c) => c + 1)}
                      >
                        Secondary
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setSampleClickCount((c) => c + 1)}
                      >
                        Outline
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => setSampleClickCount((c) => c + 1)}
                      >
                        Ghost
                      </Button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E2E8F0]">
                      <Button size="sm" variant="secondary" onClick={() => setSampleClickCount((c) => c + 1)}>
                        Small
                      </Button>
                      <Button size="md" variant="secondary" onClick={() => setSampleClickCount((c) => c + 1)}>
                        Medium
                      </Button>
                      <Button size="lg" variant="secondary" onClick={() => setSampleClickCount((c) => c + 1)}>
                        Large
                      </Button>
                      <Button size="md" variant="primary" disabled>
                        Disabled
                      </Button>
                    </div>

                    <p className="font-mono tabular-nums text-xs text-[#64748B]">
                      Interactive preview clicks: {sampleClickCount}
                    </p>
                  </CardContent>
                </Card>

                {/* Surface & MediaFrame preview */}
                <Card className="lg:col-span-5 flex flex-col gap-5 bg-white">
                  <CardHeader>
                    <CardTitle>MediaFrame Fallback</CardTitle>
                    <CardDescription>
                      Resilient image container that renders a clean technical grid whenever media is pending or unavailable.
                    </CardDescription>
                  </CardHeader>
                  <MediaFrame
                    alt="Fallback visual slot demonstration"
                    fallbackLabel="Media Slot Ready"
                    aspectRatio="16/9"
                  />
                </Card>

                {/* Surface comparison */}
                <div className="lg:col-span-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                  <Card surface="elevated">
                    <CardHeader>
                      <CardTitle>Light Surface</CardTitle>
                      <CardDescription>
                        #F8FAFC background for alternating sections, recessed containers, and footer chrome.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                  <Card surface="default" interactive>
                    <CardHeader>
                      <CardTitle>White Card Surface</CardTitle>
                      <CardDescription>
                        #FFFFFF single-elevation container with #E2E8F0 hairline border and subtle hover transition.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="bg-[#EFF6FF] border-[#BFDBFE]">
                    <CardHeader>
                      <CardTitle>Accent Soft Tint</CardTitle>
                      <CardDescription>
                        #EFF6FF reserved sparingly for selected states and active highlights.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </motion.div>
            ) : null}

            {activeTab === 'architecture' ? (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={MICRO_TRANSITION}
              >
                <Card padding="none" className="overflow-hidden bg-white">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                          <th className="py-3.5 px-6 text-xs font-semibold text-[#0F172A]">
                            Path
                          </th>
                          <th className="py-3.5 px-6 text-xs font-semibold text-[#0F172A]">
                            Responsibility
                          </th>
                          <th className="py-3.5 px-6 text-xs font-semibold text-[#0F172A] text-right">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0]">
                        {PROJECT_ARCHITECTURE.map((row) => (
                          <tr
                            key={row.path}
                            className="hover:bg-[#F8FAFC] transition-colors"
                          >
                            <td className="py-3.5 px-6 font-mono text-[13px] text-[#2563EB] whitespace-nowrap">
                              {row.path}
                            </td>
                            <td className="py-3.5 px-6 text-sm text-[#475569]">
                              {row.purpose}
                            </td>
                            <td
                              className={cn(
                                'py-3.5 px-6 text-xs font-semibold text-right whitespace-nowrap',
                                row.status === 'Ready'
                                  ? 'text-[#059669]'
                                  : 'text-[#B45309]'
                              )}
                            >
                              {row.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
