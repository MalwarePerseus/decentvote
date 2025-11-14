export default function Logo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      {/* Hexagon outer ring */}
      <path
        d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        className="text-primary"
      />
      
      {/* Inner circle with checkmark (voting symbol) */}
      <circle
        cx="16"
        cy="16"
        r="8"
        fill="url(#gradientFill)"
        className="opacity-90"
      />
      
      {/* Checkmark */}
      <path
        d="M13 16L15 18L20 13"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Gradient definition */}
      <defs>
        <linearGradient
          id="gradientFill"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" className="text-secondary" stopColor="currentColor" />
          <stop offset="100%" className="text-accent" stopColor="currentColor" />
        </linearGradient>
      </defs>
    </svg>
  );
}
