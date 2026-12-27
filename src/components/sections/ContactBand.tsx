import { motion } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import { fadeUpVariants, VIEWPORT_CONFIG } from '../../lib/motion';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';

export interface ContactBandProps {
  ownerName: string;
  onContactMe: () => void;
  onDownloadResume: () => void;
}

/**
 * Quiet closing call-to-action band positioned above the global footer.
 */
export function ContactBand({
  ownerName,
  onContactMe,
  onDownloadResume,
}: ContactBandProps) {
  return (
    <section className="py-20 sm:py-24 bg-[#F8FAFC]">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={fadeUpVariants}
          className="rounded-lg border border-[#E2E8F0] bg-white p-8 sm:p-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
        >
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-display font-semibold tracking-[-0.025em] text-[clamp(1.625rem,2.6vw,2.125rem)] leading-[1.16] text-[#0F172A]">
              Available for embedded hardware, PCB, and IoT engineering collaboration.
            </h2>
            <p className="text-[15.5px] leading-[1.68] text-[#475569]">
              Reach out to {ownerName} regarding engineering prototypes, hardware validation, or embedded systems development.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              variant="primary"
              size="lg"
              leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
              onClick={onContactMe}
            >
              Contact Me
            </Button>
            <Button
              variant="outline"
              size="lg"
              leftIcon={<Download className="h-4 w-4" aria-hidden="true" />}
              onClick={onDownloadResume}
            >
              Download Resume
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
