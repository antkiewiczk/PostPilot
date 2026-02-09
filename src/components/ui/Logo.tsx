'use client';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

const sizeConfig = {
  sm: { icon: 24, text: 'text-lg' },
  md: { icon: 32, text: 'text-xl' },
  lg: { icon: 40, text: 'text-2xl' },
  xl: { icon: 48, text: 'text-3xl' },
};

export function Logo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const { icon, text } = sizeConfig[size];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E85D04" />
            <stop offset="100%" stopColor="#F48C06" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="22" fill="url(#logoGradient)" />
        <path
          d="M16 20C16 17.7909 17.7909 16 20 16H28C30.2091 16 32 17.7909 32 20V28C32 30.2091 30.2091 32 28 32H20C17.7909 32 16 30.2091 16 28V20Z"
          fill="white"
          fillOpacity="0.95"
        />
        <circle cx="20" cy="22" r="2" fill="#E85D04" />
        <circle cx="28" cy="22" r="2" fill="#E85D04" />
        <path
          d="M18 28C18 26.8954 18.8954 26 20 26H28C29.1046 26 30 26.8954 30 28"
          stroke="#E85D04"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 26V30"
          stroke="#E85D04"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <span className={`font-bold ${text} text-[#1A1A2E]`}>
          Post<span className="text-[#E85D04]">Pilot</span>
        </span>
      )}
    </div>
  );
}
