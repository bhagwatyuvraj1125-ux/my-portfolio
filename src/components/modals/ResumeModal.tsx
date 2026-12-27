import { useState } from 'react';
import { Check, Download, FileText } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { triggerPlaceholderResumeDownload } from '../../lib/placeholderPdf';
import { Button } from '../ui/Button';
import { ModalShell } from './ModalShell';

export interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPdf = () => {
    triggerPlaceholderResumeDownload();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Download Resume"
      subtitle={SITE_CONFIG.ownerName}
      maxWidthClass="max-w-lg"
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-start gap-4 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#2563EB] shrink-0">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold text-[#0F172A]">
              Placeholder PDF ready
            </p>
            <p className="text-[13px] leading-relaxed text-[#475569]">
              This download generates a valid placeholder PDF containing your verified title, Dnyanda Sustainable Engineering Solutions Pvt. Ltd., Spark Minda Technical Center, and Tata Motors Ltd experience, technical skills, and major project titles. Replace it with your final PDF anytime by setting{' '}
              <code className="font-mono text-[#2563EB] text-xs">resumeUrl</code> and{' '}
              <code className="font-mono text-[#2563EB] text-xs">resumeIsPlaceholder: false</code> in{' '}
              <code className="font-mono text-[#0F172A] text-xs">src/config/site.ts</code>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={
              downloaded ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4" aria-hidden="true" />
              )
            }
            onClick={handleDownloadPdf}
          >
            {downloaded ? 'Placeholder PDF Downloaded' : 'Download Placeholder PDF'}
          </Button>
        </div>
      </div>
    </ModalShell>
  );
}
