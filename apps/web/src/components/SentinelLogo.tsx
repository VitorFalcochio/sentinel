export function SentinelLogo({ size = 'md', variant = 'light' }: { size?: 'sm' | 'md' | 'lg'; variant?: 'light' | 'dark' }) {
  const sizes = {
    sm: { width: 24, height: 24, textSize: 'text-lg' },
    md: { width: 32, height: 32, textSize: 'text-2xl' },
    lg: { width: 48, height: 48, textSize: 'text-3xl' },
  };

  const config = sizes[size];
  const colors = variant === 'light' ? { bg: '#00F073', text: '#080B0D' } : { bg: '#080B0D', text: '#00F073' };

  return (
    <div className="flex items-center gap-2">
      <svg
        width={config.width}
        height={config.height}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Shield base */}
        <path
          d="M16 2L4 7V16C4 24 16 30 16 30C16 30 28 24 28 16V7L16 2Z"
          stroke={colors.text}
          strokeWidth="1.5"
          fill={variant === 'light' ? colors.bg : 'none'}
        />
        {/* Checkmark inside shield */}
        <path
          d="M12 16L14.5 18.5L20 12"
          stroke={colors.text}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`${config.textSize} font-bold text-primary`}>SENTINEL</span>
    </div>
  );
}
