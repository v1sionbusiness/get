"use client";

/**
 * get brand mark: green gradient tile, inner highlight, dashed route line and
 * a white location pin carrying the delivery-bag cutout. Kept in sync with
 * public/logo.svg and public/favicon-get.svg.
 */
function BrandIcon({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="shrink-0 drop-shadow-sm"
    >
      <defs>
        <linearGradient id="get-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00D95F" />
          <stop offset="1" stopColor="#00913C" />
        </linearGradient>
        <linearGradient id="get-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="get-halo" cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* app tile */}
      <rect width="64" height="64" rx="16" fill="url(#get-tile)" />
      <rect width="64" height="64" rx="16" fill="url(#get-halo)" />
      <rect width="32" height="64" rx="16" fill="url(#get-gloss)" />
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        rx="15.25"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />

      {/* soft ground shadow under the pin */}
      <ellipse cx="32" cy="50" rx="9" ry="2.4" fill="#00361A" opacity="0.32" />

      {/* dashed route the rider follows */}
      <path
        d="M13 45.5 Q 32 53.5 51 44"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="1 5.5"
      />

      {/* location pin */}
      <path
        d="M32 11c-7.7 0-14 6.3-14 14 0 9.9 11.2 19.9 13.3 25.2a1.05 1.05 0 0 0 1.4 0C34.8 44.9 46 34.9 46 25c0-7.7-6.3-14-14-14z"
        fill="#ffffff"
      />

      {/* delivery bag inside the pin */}
      <path
        d="M28.9 22.3v-1.5a3.1 3.1 0 0 1 6.2 0v1.5"
        fill="none"
        stroke="#007A33"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <rect x="26.5" y="22.3" width="11" height="9.2" rx="2.5" fill="#007A33" />
      <path
        d="M29.6 26.1h4.8"
        stroke="#ffffff"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.92"
      />
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="get — back to home"
      className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <BrandIcon size={36} />
      <span className="text-xl font-extrabold tracking-tight">
        get<span className="text-primary">.</span>
      </span>
    </button>
  );
}
