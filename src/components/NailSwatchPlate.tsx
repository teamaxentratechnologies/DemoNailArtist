import { useId } from 'react';
import type { SwatchFinish } from '../config/studio';

interface NailSwatchPlateProps {
  finish: SwatchFinish;
  palette: [string, string, string];
  title?: string;
  subtitle?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Editorial nail silhouette and lacquer study plate crafted purely with CSS & SVG.
 * Used for interactive service previews, lookbook studies, and studio social tiles
 * so visual richness remains high without repeating photographs or relying on external URLs.
 */
export function NailSwatchPlate({
  finish,
  palette,
  title,
  subtitle,
  compact = false,
  className = '',
}: NailSwatchPlateProps) {
  const uid = useId().replace(/:/g, '');
  const [light, mid, deep] = palette;
  const gradId = `nail-grad-${uid}`;
  const sheenId = `nail-sheen-${uid}`;
  const catEyeId = `nail-cateye-${uid}`;

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 28% 22%, ${light} 0%, ${mid} 58%, ${deep}30 100%)`,
      }}
    >
      {/* Subtle hairline editorial frame */}
      <div
        className="pointer-events-none absolute inset-3 border border-[#302522]/10"
        aria-hidden="true"
      />

      {/* Sculptural trio of lacquered nail silhouettes */}
      <svg
        viewBox="0 0 220 190"
        className={compact ? 'h-[62%] w-[78%]' : 'h-[68%] w-[82%] max-w-[340px]'}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={light} />
            <stop offset="52%" stopColor={mid} />
            <stop offset="100%" stopColor={deep} />
          </linearGradient>

          <linearGradient id={sheenId} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="65%" stopColor="#302522" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.28" />
          </linearGradient>

          <linearGradient id={catEyeId} x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor={deep} stopOpacity="0.15" />
            <stop offset="44%" stopColor="#FFF7F2" stopOpacity="0.88" />
            <stop offset="56%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="100%" stopColor={deep} stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Soft botanical arc behind forms */}
        <path
          d="M28 158 C54 78, 130 32, 194 46"
          fill="none"
          stroke={deep}
          strokeOpacity="0.2"
          strokeWidth="0.8"
        />

        {/* Left tilted nail capsule */}
        <g transform="translate(52 108) rotate(-14)">
          <rect x="-18" y="-44" width="36" height="86" rx="18" fill={`url(#${gradId})`} opacity="0.9" />
          <rect x="-18" y="-44" width="36" height="86" rx="18" fill={`url(#${sheenId})`} />
          {finish === 'micro-french' && (
            <path d="M-17 -26 C-12 -46, 12 -46, 17 -26 C9 -36, -9 -36, -17 -26 Z" fill="#FFFFFF" opacity="0.96" />
          )}
          {finish === 'chrome-cat-eye' && (
            <rect x="-18" y="-44" width="36" height="86" rx="18" fill={`url(#${catEyeId})`} opacity="0.85" />
          )}
          <ellipse cx="-6" cy="-14" rx="3" ry="18" fill="#FFFFFF" opacity="0.45" />
        </g>

        {/* Right tilted nail capsule */}
        <g transform="translate(168 112) rotate(13)">
          <rect x="-18" y="-44" width="36" height="86" rx="18" fill={`url(#${gradId})`} opacity="0.9" />
          <rect x="-18" y="-44" width="36" height="86" rx="18" fill={`url(#${sheenId})`} />
          {finish === 'micro-french' && (
            <path d="M-17 -26 C-12 -46, 12 -46, 17 -26 C9 -36, -9 -36, -17 -26 Z" fill="#FFFFFF" opacity="0.96" />
          )}
          {finish === 'tortoise-espresso' || finish === 'acrylic-almond' ? (
            <>
              <ellipse cx="-4" cy="-8" rx="9" ry="14" fill="#302522" opacity="0.34" />
              <ellipse cx="6" cy="14" rx="7" ry="11" fill="#5A392F" opacity="0.3" />
              <circle cx="5" cy="-18" r="1.4" fill="#D8B37C" opacity="0.9" />
            </>
          ) : null}
          <ellipse cx="-6" cy="-14" rx="3" ry="18" fill="#FFFFFF" opacity="0.4" />
        </g>

        {/* Center primary hero almond nail silhouette */}
        <g transform="translate(110 96)">
          {/* Soft drop reflection */}
          <ellipse cx="4" cy="14" rx="28" ry="56" fill="#302522" opacity="0.1" />
          <path
            d="M0 -64 C23 -52, 29 -12, 25 36 C23 54, 13 64, 0 64 C-13 64, -23 54, -25 36 C-29 -12, -23 -52, 0 -64 Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M0 -64 C23 -52, 29 -12, 25 36 C23 54, 13 64, 0 64 C-13 64, -23 54, -25 36 C-29 -12, -23 -52, 0 -64 Z"
            fill={`url(#${sheenId})`}
          />
          <path
            d="M0 -64 C23 -52, 29 -12, 25 36 C23 54, 13 64, 0 64 C-13 64, -23 54, -25 36 C-29 -12, -23 -52, 0 -64 Z"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="0.9"
          />

          {/* Finish-specific artistic accents */}
          {finish === 'micro-french' && (
            <path
              d="M-19 -43 C-10 -66, 10 -66, 19 -43 C8 -56, -8 -56, -19 -43 Z"
              fill="#FFFFFF"
              opacity="0.98"
            />
          )}

          {(finish === 'chrome-cat-eye' || finish === 'blush-velvet') && (
            <path
              d="M0 -64 C23 -52, 29 -12, 25 36 C23 54, 13 64, 0 64 C-13 64, -23 54, -25 36 C-29 -12, -23 -52, 0 -64 Z"
              fill={`url(#${catEyeId})`}
              opacity="0.9"
            />
          )}

          {(finish === 'bridal-pearl' || finish === 'sheer-nude') && (
            <>
              <circle cx="0" cy="40" r="4.2" fill="#FFFFFF" opacity="0.95" />
              <circle cx="-1" cy="39" r="1.4" fill="#EBCFD0" opacity="0.55" />
              {finish === 'bridal-pearl' && (
                <>
                  <circle cx="-9" cy="44" r="2.2" fill="#FFFFFF" opacity="0.9" />
                  <circle cx="9" cy="44" r="2.2" fill="#FFFFFF" opacity="0.9" />
                  <path
                    d="M-18 -46 C-9 -64, 9 -64, 18 -46 C8 -57, -8 -57, -18 -46 Z"
                    fill="#FFFFFF"
                    opacity="0.9"
                  />
                </>
              )}
            </>
          )}

          {finish === 'minimal-line' && (
            <>
              <line x1="0" y1="-56" x2="0" y2="56" stroke="#B88E7B" strokeWidth="1.2" opacity="0.9" />
              <circle cx="0" cy="-16" r="2.1" fill="#C9A28E" />
            </>
          )}

          {finish === 'custom-floral' && (
            <>
              <path d="M-4 32 C2 8, -2 -18, 6 -36" fill="none" stroke="#8C635E" strokeWidth="0.9" opacity="0.7" />
              <ellipse cx="-8" cy="-4" rx="5" ry="2.6" transform="rotate(-28 -8 -4)" fill="#FFFFFF" opacity="0.75" />
              <ellipse cx="9" cy="10" rx="5" ry="2.6" transform="rotate(24 9 10)" fill="#FFFFFF" opacity="0.75" />
              <circle cx="6" cy="-24" r="2" fill="#D5B17E" />
              <circle cx="-3" cy="18" r="1.6" fill="#D5B17E" />
            </>
          )}

          {(finish === 'tortoise-espresso' || finish === 'acrylic-almond') && (
            <>
              <ellipse cx="-8" cy="-16" rx="11" ry="18" fill="#302522" opacity="0.42" />
              <ellipse cx="9" cy="14" rx="10" ry="17" fill="#5D3A30" opacity="0.38" />
              <ellipse cx="-4" cy="36" rx="9" ry="10" fill="#302522" opacity="0.28" />
              <circle cx="8" cy="-22" r="2" fill="#DEC08D" />
              <circle cx="-7" cy="6" r="1.6" fill="#DEC08D" />
              <circle cx="3" cy="24" r="1.3" fill="#DEC08D" />
            </>
          )}

          {finish === 'spa-pedicure' && (
            <>
              <circle cx="0" cy="4" r="18" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.9" />
              <circle cx="0" cy="4" r="10" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="0.9" />
            </>
          )}

          {finish === 'gel-sculpt' && (
            <path d="M-14 48 C-6 36, 6 36, 14 48" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" />
          )}

          {finish === 'refill-gloss' && (
            <path d="M-16 32 C-8 22, 8 22, 16 32" fill="none" stroke="#8C635E" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="2 3" />
          )}

          {/* Crisp specular highlight */}
          <path
            d="M-12 -34 C-15 -10, -14 14, -10 34"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.46"
          />
        </g>
      </svg>

      {/* Editorial palette dots + caption */}
      {(title || subtitle) && (
        <div className="relative z-10 mt-1 flex flex-col items-center px-5 pb-3 text-center">
          <div className="mb-2 flex items-center gap-1.5" aria-hidden="true">
            {palette.map((color, idx) => (
              <span
                key={`${color}-${idx}`}
                className="h-2.5 w-2.5 rounded-full border border-[#302522]/15"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          {title && (
            <p className="font-serif text-lg leading-tight text-[#302522]">{title}</p>
          )}
          {subtitle && (
            <p className="mt-0.5 text-xs tracking-wide text-[#5C4B46]">{subtitle}</p>
          )}
        </div>
      )}
    </div>
  );
}
