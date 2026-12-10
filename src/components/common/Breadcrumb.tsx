import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumb: React.FC<{ items: BreadcrumbItem[]; light?: boolean }> = ({
  items,
  light = false,
}) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs tracking-wide uppercase">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${light ? 'text-[#E5DED0]/60' : 'text-[#77786F]'}`}
                />
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition-colors ${
                    light
                      ? 'text-[#E5DED0]/80 hover:text-white'
                      : 'text-[#77786F] hover:text-[#35483B]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={light ? 'text-[#F4F1E9] font-medium' : 'text-[#252A25] font-medium'}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
