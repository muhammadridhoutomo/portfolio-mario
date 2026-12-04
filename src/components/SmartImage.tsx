import { useEffect, useState } from 'react';
import { BarChart3, Image as ImageIcon, Layers, Sparkles, Trophy, User } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  label: string;
  variant?: 'profile' | 'project';
  categoryBadge?: string;
  projectNumber?: string;
  className?: string;
  eager?: boolean;
  disableHoverZoom?: boolean;
  fit?: 'cover' | 'contain';
  objectPosition?: 'center' | 'top';
}

export function SmartImage({
  src,
  alt,
  label,
  variant = 'project',
  categoryBadge,
  projectNumber,
  className = '',
  eager = false,
  disableHoverZoom = false,
  fit = 'cover',
  objectPosition = 'center',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!hasError) {
    if (variant === 'profile') {
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-slate-50 via-[#EFF6FF] to-sky-100/75 ${className}`}
        >
          <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-sky-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-blue-500/15 blur-3xl" />
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className="absolute inset-0 z-10 block h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      );
    }

    const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';
    const positionClass =
      objectPosition === 'top' ? 'object-top' : 'object-center';
    const bgClass = fit === 'contain' ? 'bg-[#0B172A]' : 'bg-slate-100';

    return (
      <div className={`relative overflow-hidden ${bgClass} ${className}`}>
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          draggable={false}
          className={`absolute inset-0 block h-full w-full select-none ${fitClass} ${positionClass} ${
            disableHoverZoom
              ? ''
              : 'transition-transform duration-500 group-hover:scale-105'
          }`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
    );
  }

  if (variant === 'profile') {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F294A] via-[#133663] to-[#0EA5E9]/85 p-6 text-white ${className}`}
      >
        <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sky-400/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-blue-500/25 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-sky-300/40 bg-white/10 shadow-lg backdrop-blur-md">
            <User className="h-11 w-11 text-sky-200" strokeWidth={1.6} />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Muhammad Ridho Utomo
          </span>
          <span className="mt-1 text-xs font-medium text-sky-200/90">
            {label}
          </span>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] text-sky-100 backdrop-blur-sm">
            <ImageIcon className="h-3 w-3 text-sky-300" />
            <span>public{src}</span>
          </div>
        </div>
      </div>
    );
  }

  const iconByCategory =
    categoryBadge === 'Data Analytics' ? (
      <BarChart3 className="h-6 w-6 text-sky-600" strokeWidth={1.75} />
    ) : categoryBadge === 'Marketing & Strategy' ? (
      <Sparkles className="h-6 w-6 text-[#1D4ED8]" strokeWidth={1.75} />
    ) : categoryBadge === 'Competition' ? (
      <Trophy className="h-6 w-6 text-amber-600" strokeWidth={1.75} />
    ) : (
      <Layers className="h-6 w-6 text-[#0F294A]" strokeWidth={1.75} />
    );

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-50 via-[#EFF6FF] to-sky-50/90 p-5 ${className}`}
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-90" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-sky-400/15 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-blue-600/10 blur-2xl" />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 shadow-xs backdrop-blur-sm">
          {iconByCategory}
        </div>
        {projectNumber && (
          <span className="font-mono text-xs font-semibold tracking-wider text-[#0F294A]/50">
            CASE #{projectNumber}
          </span>
        )}
      </div>

      {/* Decorative analytical wireframe hint */}
      <div className="relative z-10 my-3 grid grid-cols-3 gap-2 opacity-80">
        <div className="h-10 rounded-lg border border-slate-200/80 bg-white/75 p-2 shadow-2xs">
          <div className="h-1.5 w-8 rounded-full bg-[#0F294A]/20" />
          <div className="mt-2 h-2.5 w-12 rounded-full bg-sky-500/40" />
        </div>
        <div className="h-10 rounded-lg border border-slate-200/80 bg-white/75 p-2 shadow-2xs">
          <div className="h-1.5 w-10 rounded-full bg-[#0F294A]/20" />
          <div className="mt-2 h-2.5 w-9 rounded-full bg-[#1D4ED8]/35" />
        </div>
        <div className="h-10 rounded-lg border border-slate-200/80 bg-white/75 p-2 shadow-2xs">
          <div className="h-1.5 w-7 rounded-full bg-[#0F294A]/20" />
          <div className="mt-2 h-2.5 w-11 rounded-full bg-sky-400/50" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-1.5">
        <p className="line-clamp-1 text-xs font-semibold text-[#0F294A]">
          {label}
        </p>
        <div className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-md border border-slate-200/90 bg-white/85 px-2.5 py-1 font-mono text-[10px] text-slate-600 shadow-2xs">
          <ImageIcon className="h-3 w-3 shrink-0 text-sky-600" />
          <span className="truncate">public{src}</span>
        </div>
      </div>
    </div>
  );
}
