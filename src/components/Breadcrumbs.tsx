import { ChevronRight } from 'lucide-react';
import { getBreadcrumbs, type RoutePath } from '../utils/router';

interface BreadcrumbsProps {
  route: RoutePath;
  onNavigate: (route: RoutePath, hash?: string) => void;
  tone?: 'light' | 'dark';
}

export function Breadcrumbs({ route, onNavigate, tone = 'light' }: BreadcrumbsProps) {
  const crumbs = getBreadcrumbs(route);
  const isDark = tone === 'dark';

  return (
    <nav aria-label="Breadcrumb" className="text-xs font-medium">
      <ol className="inline-flex flex-wrap items-center gap-1.5">
        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <li key={crumb.path} className="inline-flex items-center gap-1.5 min-w-0">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isDark ? 'text-white/40' : 'text-brand-slate/60'
                  }`}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={isDark ? 'text-white font-semibold' : 'text-brand-navy font-semibold'}
                >
                  {crumb.label}
                </span>
              ) : (
                <a
                  href={crumb.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(crumb.path);
                  }}
                  className={`transition-colors ${
                    isDark
                      ? 'text-brand-surface/80 hover:text-brand-orange'
                      : 'text-brand-slate hover:text-brand-blue-hover'
                  }`}
                >
                  {crumb.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
