export function PinkRibbonBow({ className = "w-14 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left Ribbon Tail */}
      <path
        d="M52 38C40 48 28 62 20 68L31 64L36 70C42 58 49 48 56 41Z"
        fill="#F48FB1"
      />
      {/* Right Ribbon Tail */}
      <path
        d="M68 38C80 48 92 62 100 68L89 64L84 70C78 58 71 48 64 41Z"
        fill="#F48FB1"
      />
      {/* Left Loop */}
      <path
        d="M55 34C38 14 14 10 10 24C6 38 28 46 54 37Z"
        fill="#FFADC7"
        stroke="#E75480"
        strokeWidth="2.2"
      />
      {/* Right Loop */}
      <path
        d="M65 34C82 14 106 10 110 24C114 38 92 46 66 37Z"
        fill="#FFADC7"
        stroke="#E75480"
        strokeWidth="2.2"
      />
      {/* Center Knot */}
      <rect
        x="51"
        y="25"
        width="18"
        height="18"
        rx="7"
        fill="#F06292"
        stroke="#C2185B"
        strokeWidth="2"
      />
      <circle cx="60" cy="34" r="3" fill="#FFF0F5" />
    </svg>
  );
}
