import {
  Building2,
  CloudSun,
  Droplets,
  GraduationCap,
  Recycle,
  Zap,
} from 'lucide-react';
import { SDG_MAP } from '../data/sdgs';
import type { SdgNumber } from '../types';

export function getSdgIcon(sdg: SdgNumber, className = 'w-3.5 h-3.5') {
  switch (sdg) {
    case 4:
      return <GraduationCap className={className} />;
    case 6:
      return <Droplets className={className} />;
    case 7:
      return <Zap className={className} />;
    case 11:
      return <Building2 className={className} />;
    case 12:
      return <Recycle className={className} />;
    case 13:
      return <CloudSun className={className} />;
  }
}

export function SdgBadge({
  sdg,
  compact = false,
  onClick,
}: {
  sdg: SdgNumber;
  compact?: boolean;
  onClick?: () => void;
}) {
  const def = SDG_MAP[sdg];
  const baseClass =
    'inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap transition-colors';
  const sizeClass = compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  const content = (
    <>
      {getSdgIcon(sdg, compact ? 'w-3 h-3' : 'w-3.5 h-3.5')}
      <span>SDG {def.number}</span>
      {!compact && <span className="opacity-80 hidden sm:inline">· {def.shortTitle}</span>}
    </>
  );

  const style = {
    backgroundColor: def.bgTint,
    color: def.textColor,
    borderColor: def.borderColor,
  };

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        style={style}
        className={`${baseClass} ${sizeClass} hover:brightness-95 cursor-pointer`}
      >
        {content}
      </button>
    );
  }

  return (
    <span style={style} className={`${baseClass} ${sizeClass}`}>
      {content}
    </span>
  );
}
