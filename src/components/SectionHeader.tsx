import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
  className?: string;
  light?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  description,
  centered = false,
  className,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={cn(
      'space-y-4 mb-12',
      centered ? 'text-center mx-auto max-w-3xl' : '',
      className
    )}>
      {subtitle && (
        <span className={cn(
          'text-xs font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full inline-block',
          light ? 'bg-green-400/20 text-green-300' : 'bg-green-100 text-green-600'
        )}>
          {subtitle}
        </span>
      )}
      <h2 className={cn(
        'text-3xl md:text-5xl font-bold leading-tight',
        light ? 'text-white' : 'text-green-950'
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          'text-lg leading-relaxed',
          light ? 'text-green-100' : 'text-gray-600'
        )}>
          {description}
        </p>
      )}
    </div>
  );
}
