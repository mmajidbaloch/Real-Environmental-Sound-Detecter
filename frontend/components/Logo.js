export default function Logo({ size = "medium", animated = true }) {
  const sizes = {
    small: "w-8 h-8",
    medium: "w-12 h-12",
    large: "w-16 h-16"
  };

  return (
    <div className={`${sizes[size]} relative group cursor-pointer`}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Background circle */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Main circle */}
        <circle cx="50" cy="50" r="45" fill="url(#logoGradient)" opacity="0.1" />
        
        {/* Waveform design */}
        <g filter="url(#glow)">
          {/* Left wave */}
          <path
            d="M 20 50 Q 25 35, 30 50 T 40 50"
            stroke="url(#logoGradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          {/* Middle wave */}
          <path
            d="M 35 50 Q 40 30, 45 50 T 55 50"
            stroke="url(#logoGradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          {/* Right wave */}
          <path
            d="M 50 50 Q 55 35, 60 50 T 70 50"
            stroke="url(#logoGradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          {/* Far right wave */}
          <path
            d="M 65 50 Q 70 30, 75 50 T 85 50"
            stroke="url(#logoGradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Center dot */}
        <circle cx="50" cy="50" r="3" fill="url(#logoGradient)" />
      </svg>

      {/* Animated glow on hover */}
      {animated && (
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10"></div>
      )}
    </div>
  );
}
