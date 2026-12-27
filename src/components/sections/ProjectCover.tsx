import { useState } from 'react';
import { cn } from '../../lib/cn';
import type { ProjectSlug } from '../../types/portfolio';

export interface ProjectCoverProps {
  slug: ProjectSlug;
  title: string;
  placeholderPath: string;
  imageUrl?: string;
  hasRealCoverImage?: boolean;
  alt: string;
  aspectRatio?: '16/9' | '16/10' | '21/9';
  showPathLabel?: boolean;
  className?: string;
}

const ASPECT_CLASSES = {
  '16/9': 'aspect-video',
  '16/10': 'aspect-[16/10]',
  '21/9': 'aspect-[21/9]',
};

/**
 * Distinct CAD-style engineering schematic placeholders in clean Swiss drafting linework
 * so no unrelated stock photo is misrepresented as an actual project photograph.
 */
function ProjectSchematicSvg({ slug }: { slug: ProjectSlug }) {
  if (slug === 'mukti') {
    // Hydrogen Vehicle powertrain & onboard electronics schematic
    return (
      <svg
        viewBox="0 0 800 450"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Chassis orthographic envelope */}
        <path
          d="M150 285 L195 215 H315 L385 165 H565 L645 215 L665 255 V285 Z"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
        <path
          d="M195 215 L250 265 H585 L645 215"
          stroke="#CBD5E1"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        {/* Wheels */}
        <circle cx="265" cy="292" r="42" stroke="#0F172A" strokeOpacity="0.6" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.7" />
        <circle cx="265" cy="292" r="24" stroke="#CBD5E1" strokeWidth="1.2" />
        <circle cx="575" cy="292" r="42" stroke="#0F172A" strokeOpacity="0.6" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.7" />
        <circle cx="575" cy="292" r="24" stroke="#CBD5E1" strokeWidth="1.2" />
        {/* Hydrogen tank cylinder */}
        <rect
          x="335"
          y="218"
          width="150"
          height="52"
          rx="26"
          stroke="#2563EB"
          strokeWidth="1.6"
          fill="#FFFFFF"
        />
        <line x1="365" y1="218" x2="365" y2="270" stroke="#CBD5E1" />
        <line x1="455" y1="218" x2="455" y2="270" stroke="#CBD5E1" />
        {/* Fuel cell / controller node */}
        <rect
          x="508"
          y="224"
          width="68"
          height="40"
          rx="4"
          stroke="#0F172A"
          strokeWidth="1.4"
          fill="#FFFFFF"
        />
        <path d="M485 244 H508" stroke="#2563EB" strokeWidth="1.5" />
        <path d="M542 264 V292 H575" stroke="#64748B" strokeWidth="1.2" />
        {/* Sensor bus lines */}
        <path d="M265 250 V192 H410 V218" stroke="#2563EB" strokeOpacity="0.65" strokeWidth="1.2" />
        <circle cx="410" cy="244" r="3" fill="#2563EB" />
        <circle cx="265" cy="292" r="3" fill="#2563EB" />
        <circle cx="575" cy="292" r="3" fill="#2563EB" />
        {/* Reference axis */}
        <line x1="120" y1="335" x2="680" y2="335" stroke="#CBD5E1" strokeWidth="1" />
        <text x="373" y="249" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="500">
          H₂ STORAGE
        </text>
      </svg>
    );
  }

  if (slug === 'pragati') {
    // Rocket Test Stand & instrumentation DAQ schematic
    return (
      <svg
        viewBox="0 0 800 450"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Structural test gantry frame */}
        <rect x="200" y="96" width="12" height="248" stroke="#94A3B8" strokeWidth="1.4" fill="#FFFFFF" />
        <rect x="200" y="130" width="150" height="14" stroke="#94A3B8" strokeWidth="1.2" fill="#FFFFFF" />
        <rect x="200" y="290" width="150" height="14" stroke="#94A3B8" strokeWidth="1.2" fill="#FFFFFF" />
        <line x1="160" y1="344" x2="660" y2="344" stroke="#94A3B8" strokeWidth="1.5" />
        {/* Motor assembly horizontal mount */}
        <rect
          x="260"
          y="192"
          width="210"
          height="58"
          rx="4"
          stroke="#0F172A"
          strokeWidth="1.5"
          fill="#FFFFFF"
        />
        {/* Nozzle profile */}
        <path
          d="M470 202 L515 190 V252 L470 240 Z"
          stroke="#2563EB"
          strokeWidth="1.5"
          fill="#FFFFFF"
        />
        {/* Load cell & thrust vector arrow */}
        <rect x="220" y="205" width="40" height="32" rx="3" stroke="#2563EB" strokeWidth="1.5" fill="#EFF6FF" />
        <path d="M535 221 H640 M628 211 L640 221 L628 231" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 4" />
        {/* DAQ telemetry bus */}
        <path d="M240 205 V158 H545 V128" stroke="#2563EB" strokeOpacity="0.7" strokeWidth="1.2" />
        <path d="M365 192 V158" stroke="#64748B" strokeWidth="1.2" />
        <path d="M425 192 V158" stroke="#64748B" strokeWidth="1.2" />
        <rect x="520" y="88" width="136" height="44" rx="4" stroke="#0F172A" strokeWidth="1.3" fill="#FFFFFF" />
        <text x="543" y="114" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="500">
          DAQ · SENSORS
        </text>
        {/* Reference waveform trace */}
        <path
          d="M520 296 H560 L578 278 L592 260 L612 292 L630 296 H656"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <circle cx="240" cy="221" r="3" fill="#2563EB" />
        <circle cx="365" cy="192" r="3" fill="#0F172A" />
        <circle cx="425" cy="192" r="3" fill="#0F172A" />
      </svg>
    );
  }

  if (slug === 'shivtej') {
    // Motion Control gimbal & rocket dynamics schematic
    return (
      <svg
        viewBox="0 0 800 450"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Concentric angular reference rings */}
        <circle cx="400" cy="225" r="132" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx="400" cy="225" r="92" stroke="#94A3B8" strokeWidth="1.2" />
        <line x1="220" y1="225" x2="580" y2="225" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="400" y1="68" x2="400" y2="382" stroke="#CBD5E1" strokeWidth="1" />
        {/* Angled rocket/gimbal silhouette */}
        <g transform="rotate(-14 400 225)">
          <path
            d="M400 84 L424 134 V288 L442 324 H424 L400 310 L376 324 H358 L376 288 V134 Z"
            stroke="#0F172A"
            strokeWidth="1.5"
            fill="#FFFFFF"
          />
          <rect x="384" y="182" width="32" height="58" rx="3" stroke="#2563EB" strokeWidth="1.4" fill="#EFF6FF" />
          <line x1="376" y1="134" x2="424" y2="134" stroke="#94A3B8" strokeWidth="1.2" />
        </g>
        {/* Dual servo/actuator callout brackets */}
        <path d="M510 175 H590" stroke="#2563EB" strokeWidth="1.2" />
        <rect x="590" y="156" width="110" height="38" rx="4" stroke="#CBD5E1" fill="#FFFFFF" />
        <text x="610" y="179" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="500">
          CTRL LOOP
        </text>
        <path d="M292 276 H210" stroke="#64748B" strokeWidth="1.2" />
        <rect x="98" y="257" width="112" height="38" rx="4" stroke="#CBD5E1" fill="#FFFFFF" />
        <text x="117" y="280" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="500">
          ACTUATORS
        </text>
        <circle cx="400" cy="225" r="3.5" fill="#2563EB" />
      </svg>
    );
  }

  // shoonya-avkasha — Aerospace Prototype & orbital geometry schematic
  return (
    <svg
      viewBox="0 0 800 450"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Orbital arcs */}
      <ellipse
        cx="400"
        cy="235"
        rx="265"
        ry="88"
        transform="rotate(-12 400 235)"
        stroke="#CBD5E1"
        strokeWidth="1.2"
        strokeDasharray="6 6"
      />
      <ellipse
        cx="400"
        cy="235"
        rx="185"
        ry="58"
        transform="rotate(-12 400 235)"
        stroke="#2563EB"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Central avionics/payload cube isometric frame */}
      <polygon
        points="400,148 474,186 474,264 400,302 326,264 326,186"
        stroke="#0F172A"
        strokeWidth="1.5"
        fill="#FFFFFF"
      />
      <path d="M400 148 V225 M326 186 L400 225 L474 186" stroke="#2563EB" strokeWidth="1.4" />
      <line x1="400" y1="225" x2="400" y2="302" stroke="#94A3B8" strokeWidth="1.2" />
      {/* Deployable solar / fin wings */}
      <path d="M326 218 L228 192 L228 242 L326 254" stroke="#94A3B8" strokeWidth="1.3" fill="#F8FAFC" />
      <path d="M474 218 L572 192 L572 242 L474 254" stroke="#94A3B8" strokeWidth="1.3" fill="#F8FAFC" />
      {/* Telemetry nodes on orbit */}
      <circle cx="604" cy="148" r="3.5" fill="#2563EB" />
      <circle cx="196" cy="296" r="3.5" fill="#0F172A" />
      <circle cx="400" cy="225" r="3.5" fill="#2563EB" />
    </svg>
  );
}

/**
 * Renders either the project's actual photograph (when hasRealCoverImage is true)
 * or its dedicated domain-specific technical CAD schematic placeholder in light drafting style.
 */
export function ProjectCover({
  slug,
  placeholderPath,
  imageUrl,
  hasRealCoverImage = false,
  alt,
  aspectRatio = '16/9',
  showPathLabel = true,
  className,
}: ProjectCoverProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const useRealImage = Boolean(hasRealCoverImage && imageUrl && !imageFailed);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#F8FAFC] border-b border-[#E2E8F0]',
        ASPECT_CLASSES[aspectRatio],
        className
      )}
    >
      {useRealImage ? (
        <img
          src={imageUrl}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div
          className="relative h-full w-full engineering-grid-bg transition-transform duration-300 group-hover:scale-[1.015]"
          role="img"
          aria-label={alt}
        >
          <ProjectSchematicSvg slug={slug} />

          {/* Corner drafting ticks */}
          <span
            className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[#CBD5E1]"
            aria-hidden="true"
          />
          <span
            className="absolute top-3 right-3 h-3 w-3 border-t border-r border-[#CBD5E1]"
            aria-hidden="true"
          />

          {showPathLabel ? (
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-2 bg-white/90 border-t border-[#E2E8F0] text-[11px] font-mono text-[#64748B]">
              <span className="truncate">Image slot · {placeholderPath}</span>
              <span className="shrink-0 text-[#475569]">Placeholder</span>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
