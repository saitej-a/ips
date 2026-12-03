import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  animated?: boolean;
  hideSvg?: boolean;
  svgId?: string;
  surface?: 'light' | 'dark';
  className?: string;
}

const UI_EASE: [number, number, number, number] = [0.2, 0, 0, 1];

/**
 * Crisp transparent-background vector SVG brand mark for Integrated Power Systems (IPS).
 * Adapts navy ink to crisp white on dark surfaces so no white pill wrapper is needed.
 */
export function BrandLogo({
  animated = false,
  hideSvg = false,
  svgId,
  surface = 'light',
  className,
}: BrandLogoProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;
  const maskId = svgId ? `${svgId}-p-mask` : 'ips-p-bolt-mask';

  const isDarkSurface = surface === 'dark';
  const primaryInk = isDarkSurface ? '#FFFFFF' : '#0A224E';
  const accentOrange = isDarkSurface ? '#FF6A1A' : '#F25C05';
  const midRuleColor = isDarkSurface ? '#8D99AE' : '#64748B';
  const bottomRuleColor = isDarkSurface ? '#C7CEDB' : '#334155';

  return (
    <svg
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -4 320 120"
      fill="none"
      shapeRendering="geometricPrecision"
      textRendering="geometricPrecision"
      role="img"
      aria-label="Integrated Power Systems — Powering Homes & Industries"
      className={cn(
        'block h-11 w-auto select-none',
        hideSvg ? 'opacity-0' : 'opacity-100',
        className
      )}
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="-4" width="320" height="120" fill="white" />
          <path
            d="M150 25 L122 44.5 H136 L112 66.5 L150 42 H136 Z"
            fill="black"
          />
        </mask>
      </defs>

      {/* Rising Sun behind I */}
      <motion.g
        style={{ transformOrigin: '68px 22px' }}
        initial={shouldAnimate ? { opacity: 0, y: 6, scale: 0.82 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.16, ease: UI_EASE }}
      >
        <circle cx="68" cy="22" r="10.5" fill="#F59E0B" />
        <g fill={accentOrange}>
          <polygon points="54.5,23.5 47,23.8 54.5,21.5" />
          <polygon points="55.3,17.8 48.5,14.8 56.5,16.1" />
          <polygon points="58.2,12.8 53.3,7.3 60.0,11.4" />
          <polygon points="62.8,9.4 60.5,2.4 65.0,8.7" />
          <polygon points="68.3,8.2 69.2,1.0 70.6,8.4" />
          <polygon points="73.8,9.6 77.6,3.4 75.8,10.7" />
          <polygon points="78.2,13.2 84.3,9.2 79.6,14.8" />
        </g>
      </motion.g>

      {/* I */}
      <motion.path
        d="M70 22 H96 L82 74 H56 Z"
        fill={primaryInk}
        initial={shouldAnimate ? { opacity: 0, y: 6 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.04, ease: UI_EASE }}
      />

      {/* P with true cutout Lightning Bolt */}
      <motion.path
        d="M108 22 H156 C174 22 180 31 177 41 C174 51 161 57 144 57 H123.5 L119 74 H94 Z"
        fill={primaryInk}
        mask={`url(#${maskId})`}
        initial={shouldAnimate ? { opacity: 0, y: 6 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.1, ease: UI_EASE }}
      />

      {/* S */}
      <motion.path
        d="M266 22 L255 33 H220 C212 33 209 35 208.5 37.5 C208 40 211 42 219 42 H236 C256 42 265 48 263 59 C261 69 249 74 227 74 H172 L183 63 H226 C234 63 237 61 237.5 58.5 C238 56 235 54 227 54 H210 C190 54 181 48 183 37 C185 27 197 22 219 22 Z"
        fill={accentOrange}
        initial={shouldAnimate ? { opacity: 0, y: 6 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.18, ease: UI_EASE }}
      />

      {/* Top Flanking Rules & Main Wordmark */}
      <motion.line
        x1="8"
        y1="87.5"
        x2="26"
        y2="87.5"
        stroke={accentOrange}
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.24, ease: UI_EASE }}
      />
      <motion.line
        x1="294"
        y1="87.5"
        x2="312"
        y2="87.5"
        stroke={accentOrange}
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.24, ease: UI_EASE }}
      />
      <motion.text
        x="160"
        y="92.5"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="15.5"
        fontWeight="700"
        letterSpacing="0.9"
        initial={shouldAnimate ? { opacity: 0, y: 4 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.22, ease: UI_EASE }}
      >
        <tspan fill={primaryInk}>INTEGRATED </tspan>
        <tspan fill={accentOrange}>POWER </tspan>
        <tspan fill={primaryInk}>SYSTEMS</tspan>
      </motion.text>

      {/* Subtle Mid Rule */}
      <motion.line
        x1="28"
        y1="98"
        x2="292"
        y2="98"
        stroke={midRuleColor}
        strokeWidth="0.7"
        strokeOpacity="0.7"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 0.7 }}
        transition={{ duration: 0.35, delay: 0.28, ease: UI_EASE }}
      />

      {/* Bottom Tagline & Flanking Rules */}
      <motion.line
        x1="26"
        y1="106"
        x2="64"
        y2="106"
        stroke={bottomRuleColor}
        strokeWidth="0.9"
        strokeLinecap="round"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.32, ease: UI_EASE }}
      />
      <motion.line
        x1="256"
        y1="106"
        x2="294"
        y2="106"
        stroke={bottomRuleColor}
        strokeWidth="0.9"
        strokeLinecap="round"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.32, ease: UI_EASE }}
      />
      <motion.text
        x="160"
        y="108.8"
        textAnchor="middle"
        fontFamily="var(--font-sans)"
        fontSize="7.8"
        fontWeight="700"
        letterSpacing="1.4"
        fill={primaryInk}
        initial={shouldAnimate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.32, ease: UI_EASE }}
      >
        POWERING HOMES &amp; INDUSTRIES
      </motion.text>
    </svg>
  );
}
