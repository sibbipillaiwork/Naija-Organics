import React from 'react';

function CrueltyFreeIcon({ className = 'w-6 h-6 sm:w-7 sm:h-7' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.5 11.5C8.5 7 9.5 3.5 11.5 3.5C12.8 3.5 13.2 6.5 12.5 10" />
      <path d="M13 10.2C14.2 6 16.2 3.5 17.5 4.2C18.6 4.8 17.2 8.2 15.2 11.2" />
      <path d="M6.5 16.5C5.5 14 7 11.5 10 11.5H13.5C16.5 11.5 18.5 13.5 18.5 16C18.5 18.5 16.5 20 13.5 20H9.5C7.8 20 6.8 18.8 6.5 16.5Z" />
      <circle cx="15" cy="14.5" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="5.5" cy="17.5" r="1.2" />
    </svg>
  );
}

function VeganIcon({ className = 'w-6 h-6 sm:w-7 sm:h-7' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 20V10" />
      <path d="M12 14C7.5 14 5 10.5 5 6.5C8.8 6.5 12 9 12 14Z" />
      <path d="M12 11.5C16.5 11.5 19 8 19 4C15.2 4 12 6.5 12 11.5Z" />
    </svg>
  );
}

function SulphateFreeIcon({ className = 'w-6 h-6 sm:w-7 sm:h-7' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="12" cy="12" rx="7" ry="3" transform="rotate(45 12 12)" />
      <ellipse cx="12" cy="12" rx="7" ry="3" transform="rotate(-45 12 12)" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <path d="M5 19L19 5" strokeWidth="1.75" />
    </svg>
  );
}

function NaturalExtractsIcon({ className = 'w-6 h-6 sm:w-7 sm:h-7' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12.5H19C19 16.5 16 19.5 12 19.5C8 19.5 5 16.5 5 12.5Z" />
      <path d="M14.5 12.5L18.5 5.5" />
      <path d="M9.5 12.5C9.5 9.8 11 7.8 13 7C13 9.2 11.6 11.2 9.5 12.5Z" />
      <circle cx="8.5" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

const TRUST_BADGES = [
  {
    id: 'cruelty-free',
    label: 'Cruelty Free',
    Icon: CrueltyFreeIcon,
  },
  {
    id: 'vegan',
    label: 'Vegan',
    Icon: VeganIcon,
  },
  {
    id: 'sulphate-free',
    label: 'Sulphate Free',
    Icon: SulphateFreeIcon,
  },
  {
    id: 'natural-extracts',
    label: '100% Natural Extracts',
    Icon: NaturalExtractsIcon,
  },
];

export const PDP_COMMITMENTS_SECTION_SETTINGS = {
  heading: 'Committed to You & Nature',
};

/**
 * Block 3: "Committed to You & Nature" — Lean High-Contrast Forest Green Band
 * - Centered heading on #4a6d52
 * - Stacked 2x2 grid on mobile, 4-column balanced strip on desktop
 * - Enlarged line-art botanical icons (Cruelty Free, Vegan, Sulphate Free, 100% Natural Extracts)
 */
export default function PdpCommittedToNature({ sectionSettings }) {
  const settings = { ...PDP_COMMITMENTS_SECTION_SETTINGS, ...sectionSettings };

  return (
    <section
      className="py-8 sm:py-10 bg-[#4a6d52] text-[#fbf9eb]"
      aria-labelledby="committed-nature-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2
          id="committed-nature-heading"
          className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-[#fbf9eb] text-center"
        >
          {settings.heading}
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {TRUST_BADGES.map(({ id, label, Icon }) => (
            <div
              key={id}
              className="rounded-2xl bg-[#fbf9eb]/10 border border-[#fbf9eb]/18 px-3.5 py-4 sm:py-5 flex flex-col items-center justify-center text-center gap-3"
            >
              <span className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#dbb489]/20 border border-[#dbb489]/60 text-[#dbb489] flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#fbf9eb] leading-snug">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
