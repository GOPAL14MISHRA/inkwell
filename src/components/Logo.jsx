import React from 'react'

function Logo({ width = "80px" }) {
  const size = parseInt(width)

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Dark navy background */}
        <linearGradient id="bgGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1a1a2e" />
          <stop offset="100%" stopColor="#16213e" />
        </linearGradient>

        {/* Red-pink to purple accent */}
        <linearGradient id="accentGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e94560" />
          <stop offset="100%" stopColor="#9b59b6" />
        </linearGradient>

        {/* Soft white for letters */}
        <linearGradient id="letterGrad" x1="0" y1="0" x2="0" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#a8b2d8" />
        </linearGradient>

        {/* Glow filter */}
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Soft inner glow */}
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer glow ring */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="url(#accentGrad)" strokeWidth="0.5" opacity="0.4" />

      {/* Main background circle */}
      <circle cx="50" cy="50" r="45" fill="url(#bgGrad)" />

      {/* Accent border ring */}
      <circle cx="50" cy="50" r="45" stroke="url(#accentGrad)" strokeWidth="2" fill="none" filter="url(#glow)" />

      {/* Inner decorative ring */}
      <circle cx="50" cy="50" r="38" stroke="#0f3460" strokeWidth="1" fill="none" opacity="0.8" />

      {/* Quill / pen icon — represents writing */}
      <g filter="url(#softGlow)">
        {/* Pen body diagonal */}
        <line x1="34" y1="62" x2="58" y2="34" stroke="url(#accentGrad)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Pen tip */}
        <polygon points="34,62 30,70 40,64" fill="#e94560" opacity="0.9" />
        {/* Pen nib shine */}
        <line x1="30" y1="70" x2="36" y2="63" stroke="#ffffff" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
        {/* Pen top cap */}
        <rect x="54" y="28" width="10" height="5" rx="2.5"
              fill="none" stroke="url(#accentGrad)" strokeWidth="1.5"
              transform="rotate(-45 59 30.5)" />
      </g>

      {/* Decorative lines — notebook lines representing writing */}
      <g opacity="0.25">
        <line x1="28" y1="72" x2="52" y2="72" stroke="#a8b2d8" strokeWidth="1" strokeLinecap="round" />
        <line x1="28" y1="76" x2="45" y2="76" stroke="#a8b2d8" strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* GM initials — subtle, small, bottom right */}
      <text
        x="62"
        y="75"
        fontFamily="Georgia, serif"
        fontSize="11"
        fontWeight="bold"
        fill="url(#accentGrad)"
        opacity="0.85"
        filter="url(#softGlow)"
      >GM</text>

    </svg>
  )
}

export default Logo
