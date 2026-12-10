import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
}) => {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl';
  const titleColor = light ? 'text-[#F4F1E9]' : 'text-[#252A25]';
  const eyebrowColor = light ? 'text-[#B39A78]' : 'text-[#35483B]';
  const subtitleColor = light ? 'text-[#E5DED0]/85' : 'text-[#77786F]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${alignClass} ${className}`}
    >
      {eyebrow && (
        <p className={`text-xs font-semibold uppercase tracking-[0.18em] mb-3 ${eyebrowColor}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] ${titleColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${subtitleColor}`}>{subtitle}</p>
      )}
    </motion.div>
  );
};
