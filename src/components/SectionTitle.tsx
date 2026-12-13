interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionTitleProps) {
  const isCenter = align === 'center';

  return (
    <div className={isCenter ? 'text-center max-w-3xl mx-auto mb-12' : 'text-left max-w-3xl mb-10'}>
      {eyebrow && (
        <span
          className={`inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3 ${
            light ? 'bg-white/10 text-lemon' : 'bg-lemon-soft text-navy border border-gold/30'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      <div
        className={`w-20 h-1 bg-gradient-to-r from-gold to-lemon rounded-full mt-4 ${isCenter ? 'mx-auto' : ''}`}
      />
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? 'text-gray-200' : 'text-gray-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
