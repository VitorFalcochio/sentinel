interface BadgeProps {
  variant?: 'critical' | 'high' | 'medium' | 'low' | 'info' | 'success';
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = 'info', children, className = '' }: BadgeProps) {
  const variants = {
    critical: 'bg-critical/20 text-critical',
    high: 'bg-high/20 text-high',
    medium: 'bg-warning/20 text-warning',
    low: 'bg-info/20 text-info',
    info: 'bg-info/20 text-info',
    success: 'bg-primary/20 text-primary',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
