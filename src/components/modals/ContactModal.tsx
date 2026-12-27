import { SITE_CONFIG } from '../../config/site';
import type { SocialLink } from '../../types/portfolio';
import { Button } from '../ui/Button';
import { SocialIcon } from '../ui/SocialIcon';
import { ModalShell } from './ModalShell';

export interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  highlightedLink?: SocialLink | null;
  onJumpToContactSection?: () => void;
}

/**
 * Lightweight shortcut modal shown only if a placeholder link is clicked from outside
 * the Contact section—directs the user to configure Email, LinkedIn, GitHub, and Fiverr.
 */
export function ContactModal({
  open,
  onClose,
  highlightedLink,
  onJumpToContactSection,
}: ContactModalProps) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Configure Contact Link"
      subtitle={SITE_CONFIG.ownerName}
      maxWidthClass="max-w-md"
    >
      <div className="flex flex-col gap-5">
        {highlightedLink ? (
          <div className="flex items-start gap-3.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#2563EB] shrink-0">
              <SocialIcon id={highlightedLink.id} className="h-[18px] w-[18px]" />
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold text-[#0F172A]">
                {highlightedLink.label} is not configured yet
              </span>
              <p className="text-[13px] leading-relaxed text-[#475569]">
                {highlightedLink.hint}.
              </p>
            </div>
          </div>
        ) : null}

        <div className="flex items-center justify-end gap-3">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
          {onJumpToContactSection ? (
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                onClose();
                onJumpToContactSection();
              }}
            >
              Go to Contact Section
            </Button>
          ) : null}
        </div>
      </div>
    </ModalShell>
  );
}
