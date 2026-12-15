import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  title: string;
  aspectClassName?: string;
  className?: string;
  specimenType?: 'venuemonk' | 'aiprobably';
  priority?: boolean;
}

export const SpecimenGraphic: React.FC<{ type: 'venuemonk' | 'aiprobably' }> = ({ type }) => {
  if (type === 'venuemonk') {
    return (
      <div className="relative w-full h-full bg-[#111216] text-white p-6 sm:p-8 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 tabular-nums">
          <span>EDITORIAL CALENDAR · Q1–Q4</span>
          <span>BRAND VOICE MATRIX</span>
        </div>
        <svg viewBox="0 0 400 220" className="w-full h-auto my-auto" aria-hidden="true">
          <defs>
            <pattern id="editorialGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="220" fill="url(#editorialGrid)" rx="8" />
          <rect x="24" y="24" width="108" height="172" rx="6" fill="#1A1B22" stroke="#2D2F3B" strokeWidth="1" />
          <rect x="38" y="42" width="52" height="7" rx="2" fill="#6366F1" />
          <rect x="38" y="62" width="80" height="5" rx="2" fill="#71717A" />
          <rect x="38" y="78" width="68" height="5" rx="2" fill="#52525B" />
          <rect x="38" y="108" width="80" height="24" rx="4" fill="#232530" />
          <rect x="38" y="142" width="80" height="24" rx="4" fill="#232530" />

          <rect x="148" y="24" width="228" height="172" rx="6" fill="#17181E" stroke="#2D2F3B" strokeWidth="1" />
          <line x1="148" y1="64" x2="376" y2="64" stroke="#27272A" strokeWidth="1" />
          <line x1="148" y1="108" x2="376" y2="108" stroke="#27272A" strokeWidth="1" />
          <line x1="148" y1="152" x2="376" y2="152" stroke="#27272A" strokeWidth="1" />
          <rect x="166" y="40" width="76" height="8" rx="2" fill="#E4E4E7" />
          <rect x="292" y="40" width="64" height="8" rx="2" fill="#6366F1" />
          <rect x="166" y="82" width="110" height="7" rx="2" fill="#A1A1AA" />
          <rect x="308" y="82" width="48" height="7" rx="2" fill="#3F3F46" />
          <rect x="166" y="126" width="94" height="7" rx="2" fill="#A1A1AA" />
          <rect x="296" y="126" width="60" height="7" rx="2" fill="#6366F1" />
          <rect x="166" y="170" width="124" height="7" rx="2" fill="#71717A" />
          <rect x="312" y="170" width="44" height="7" rx="2" fill="#3F3F46" />
        </svg>
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 tabular-nums">
          <span>MULTI-CHANNEL CADENCE</span>
          <span>VENUEMONK · 2022–2023</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#F3F4F6] text-[#0A0A0B] p-6 sm:p-8 flex flex-col justify-between overflow-hidden select-none border-b border-zinc-200/70">
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 tabular-nums">
        <span>CAMPAIGN AMPLIFICATION</span>
        <span>SOCIAL &amp; DIGITAL</span>
      </div>
      <svg viewBox="0 0 400 220" className="w-full h-auto my-auto" aria-hidden="true">
        <defs>
          <pattern id="campaignGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E4E4E7" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="220" fill="url(#campaignGrid)" rx="8" />
        <path
          d="M 40 165 C 95 160, 125 118, 175 112 C 230 105, 255 68, 360 48"
          fill="none"
          stroke="#4338CA"
          strokeWidth="2.5"
        />
        <path
          d="M 40 176 C 100 172, 140 148, 195 138 C 250 128, 290 108, 360 94"
          fill="none"
          stroke="#A1A1AA"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="175" cy="112" r="4.5" fill="#4338CA" />
        <circle cx="272" cy="72" r="4.5" fill="#4338CA" />
        <circle cx="360" cy="48" r="4.5" fill="#0A0A0B" />
        <line x1="40" y1="184" x2="364" y2="184" stroke="#D4D4D8" strokeWidth="1" />
      </svg>
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 tabular-nums">
        <span>AUDIENCE ENGAGEMENT</span>
        <span>AI PROBABLY · 2021–2022</span>
      </div>
    </div>
  );
};

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  title,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  specimenType,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (specimenType) {
    return (
      <div className={`relative overflow-hidden bg-zinc-100 ${aspectClassName} ${className}`}>
        <SpecimenGraphic type={specimenType} />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-zinc-100 ${aspectClassName} ${className}`}>
      {src && !hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200 text-zinc-600">
          <Layers className="w-6 h-6 mb-2 text-zinc-400" strokeWidth={1.5} />
          <span className="text-sm font-medium text-zinc-800 text-center">{title}</span>
        </div>
      )}
    </div>
  );
};
