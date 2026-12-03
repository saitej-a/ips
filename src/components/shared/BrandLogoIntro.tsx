import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Theme } from '@/hooks/useTheme';

interface BrandLogoIntroProps {
  theme: Theme;
  onRevealNavbarLogo: () => void;
  onComplete: () => void;
}

type IntroStage = 'trace' | 'fill' | 'dock';

interface DockTransform {
  x: number;
  y: number;
  scale: number;
}

const UI_EASE: [number, number, number, number] = [0.2, 0, 0, 1];
const GLIDE_EASE: [number, number, number, number] = [0.42, 0, 0.18, 1];

const SUN_RAYS = [
  'M 54.5 23.5 L 47 23.8 L 54.5 21.5 Z',
  'M 55.3 17.8 L 48.5 14.8 L 56.5 16.1 Z',
  'M 58.2 12.8 L 53.3 7.3 L 60.0 11.4 Z',
  'M 62.8 9.4 L 60.5 2.4 L 65.0 8.7 Z',
  'M 68.3 8.2 L 69.2 1.0 L 70.6 8.4 Z',
  'M 73.8 9.6 L 77.6 3.4 L 75.8 10.7 Z',
  'M 78.2 13.2 L 84.3 9.2 L 79.6 14.8 Z',
] as const;

const PATH_I = 'M70 22 H96 L82 74 H56 Z';
const PATH_P =
  'M108 22 H156 C174 22 180 31 177 41 C174 51 161 57 144 57 H123.5 L119 74 H94 Z';
const PATH_BOLT = 'M150 25 L122 44.5 H136 L112 66.5 L150 42 H136 Z';
const PATH_S =
  'M266 22 L255 33 H220 C212 33 209 35 208.5 37.5 C208 40 211 42 219 42 H236 C256 42 265 48 263 59 C261 69 249 74 227 74 H172 L183 63 H226 C234 63 237 61 237.5 58.5 C238 56 235 54 227 54 H210 C190 54 181 48 183 37 C185 27 197 22 219 22 Z';

/**
 * Full-screen plain-background opening animation (~2s):
 * 1. Traces SVG outlines like a pen/turtle on the active Light/Dark canvas
 * 2. Fills the brand colors cleanly
 * 3. Glides smoothly with a GPU ghost-trail into the top-left Navbar logo slot
 */
export function BrandLogoIntro({
  theme,
  onRevealNavbarLogo,
  onComplete,
}: BrandLogoIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const completedRef = useRef(false);
  const revealedRef = useRef(false);
  const onRevealRef = useRef(onRevealNavbarLogo);
  const onCompleteRef = useRef(onComplete);
  onRevealRef.current = onRevealNavbarLogo;
  onCompleteRef.current = onComplete;

  const [stage, setStage] = useState<IntroStage>('trace');
  const [dockTransform, setDockTransform] = useState<DockTransform>({
    x: 0,
    y: 0,
    scale: 1,
  });

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (!revealedRef.current) {
      revealedRef.current = true;
      onRevealRef.current();
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        onCompleteRef.current();
      });
    });
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    const fillTimer = window.setTimeout(() => {
      setStage('fill');
    }, 740);

    const dockTimer = window.setTimeout(() => {
      const introSvg = svgRef.current;
      const targetSvg = document.getElementById('navbar-brand-logo-svg');
      if (introSvg && targetSvg) {
        const introRect = introSvg.getBoundingClientRect();
        const targetRect = targetSvg.getBoundingClientRect();
        if (introRect.width > 0 && targetRect.width > 0) {
          const introCenterX = introRect.left + introRect.width / 2;
          const introCenterY = introRect.top + introRect.height / 2;
          const targetCenterX = targetRect.left + targetRect.width / 2;
          const targetCenterY = targetRect.top + targetRect.height / 2;
          setDockTransform({
            x: targetCenterX - introCenterX,
            y: targetCenterY - introCenterY,
            scale: targetRect.width / introRect.width,
          });
        }
      }
      setStage('dock');
    }, 1320);

    const endFallbackTimer = window.setTimeout(() => {
      finishIntro();
    }, 2250);

    return () => {
      window.clearTimeout(fillTimer);
      window.clearTimeout(dockTimer);
      window.clearTimeout(endFallbackTimer);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  const isDark = theme === 'dark';
  const isFilled = stage === 'fill' || stage === 'dock';
  const isDocking = stage === 'dock';

  const primaryInk = isDark ? '#FFFFFF' : '#0A224E';
  const accentOrange = isDark ? '#FF6A1A' : '#F25C05';
  const secondaryRule = isDark ? '#C7CEDB' : '#334155';
  const midRule = isDark ? '#8D99AE' : '#64748B';
  const tracePrimary = isDark ? '#FFFFFF' : '#0A224E';

  return (
    <div
      aria-hidden="true"
      className={
        isDocking
          ? 'pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden'
          : 'fixed inset-0 z-50 flex items-center justify-center overflow-hidden'
      }
    >
      {/* Plain Theme-Matched Backdrop */}
      <motion.div
        className="absolute inset-0 bg-canvas"
        style={{ willChange: 'opacity' }}
        initial={{ opacity: 1 }}
        animate={{ opacity: isDocking ? 0 : 1 }}
        transition={{ duration: 0.58, delay: isDocking ? 0.1 : 0, ease: UI_EASE }}
      />

      {/* Subtle GPU Motion-Blur Ghost Trail during Glide */}
      {isDocking && (
        <motion.div
          className="pointer-events-none absolute z-10 flex items-center justify-center"
          style={{ willChange: 'transform, opacity' }}
          initial={{ x: 0, y: 0, scale: 1, opacity: 0.24 }}
          animate={{
            x: dockTransform.x,
            y: dockTransform.y,
            scale: dockTransform.scale,
            opacity: [0.24, 0.18, 0],
          }}
          transition={{
            x: { duration: 0.72, delay: 0.045, ease: GLIDE_EASE },
            y: { duration: 0.72, delay: 0.045, ease: GLIDE_EASE },
            scale: { duration: 0.72, delay: 0.045, ease: GLIDE_EASE },
            opacity: { duration: 0.65, delay: 0.045, ease: UI_EASE },
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -4 320 120"
            fill="none"
            shapeRendering="geometricPrecision"
            className="h-auto w-[260px] sm:w-[340px] md:w-[380px] select-none"
          >
            <circle cx="68" cy="22" r="10.5" fill="#F59E0B" />
            <path d={PATH_I} fill={primaryInk} />
            <path d={PATH_P} fill={primaryInk} />
            <path d={PATH_S} fill={accentOrange} />
          </svg>
        </motion.div>
      )}

      {/* Centered Logo -> Glides Smoothly & Fits into Top-Left Navbar Slot */}
      <motion.div
        className="relative z-20 flex items-center justify-center"
        style={{ willChange: 'transform' }}
        initial={{ x: 0, y: 0, scale: 1 }}
        animate={
          isDocking
            ? { x: dockTransform.x, y: dockTransform.y, scale: dockTransform.scale }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={{ duration: 0.72, ease: GLIDE_EASE }}
        onAnimationComplete={() => {
          if (isDocking) {
            finishIntro();
          }
        }}
      >
        <svg
          ref={svgRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -4 320 120"
          fill="none"
          shapeRendering="geometricPrecision"
          textRendering="geometricPrecision"
          className="h-auto w-[260px] sm:w-[340px] md:w-[380px] select-none"
        >
          <defs>
            <mask id="intro-ips-p-mask">
              <rect x="0" y="-4" width="320" height="120" fill="white" />
              <path d={PATH_BOLT} fill="black" />
            </mask>
            <mask id="intro-sun-behind-i">
              <rect x="0" y="-4" width="320" height="120" fill="white" />
              <path d={PATH_I} fill="black" />
            </mask>
          </defs>

          {/* Sun behind I: Trace Outline -> Fill */}
          <g mask="url(#intro-sun-behind-i)">
            <motion.circle
              cx="68"
              cy="22"
              r="10.5"
              fill="#F59E0B"
              stroke="#F59E0B"
              strokeWidth="1.6"
              initial={{ pathLength: 0, fillOpacity: 0, strokeOpacity: 1 }}
              animate={{
                pathLength: 1,
                fillOpacity: isFilled ? 1 : 0,
                strokeOpacity: isFilled ? 0 : 1,
              }}
              transition={{
                pathLength: { duration: 0.48, delay: 0.08, ease: UI_EASE },
                fillOpacity: { duration: 0.32, ease: UI_EASE },
                strokeOpacity: { duration: 0.24, delay: 0.08, ease: UI_EASE },
              }}
            />
            {SUN_RAYS.map((ray, idx) => (
              <motion.path
                key={ray}
                d={ray}
                fill={accentOrange}
                stroke={accentOrange}
                strokeWidth="1.2"
                strokeLinejoin="round"
                initial={{ pathLength: 0, fillOpacity: 0, strokeOpacity: 1 }}
                animate={{
                  pathLength: 1,
                  fillOpacity: isFilled ? 1 : 0,
                  strokeOpacity: isFilled ? 0 : 1,
                }}
                transition={{
                  pathLength: {
                    duration: 0.34,
                    delay: 0.15 + idx * 0.032,
                    ease: UI_EASE,
                  },
                  fillOpacity: { duration: 0.28, ease: UI_EASE },
                  strokeOpacity: { duration: 0.24, delay: 0.08, ease: UI_EASE },
                }}
              />
            ))}
          </g>

          {/* Letter I: Trace Outline -> Fill */}
          <motion.path
            d={PATH_I}
            fill={primaryInk}
            stroke={tracePrimary}
            strokeWidth="1.8"
            strokeLinejoin="round"
            initial={{ pathLength: 0, fillOpacity: 0, strokeOpacity: 1 }}
            animate={{
              pathLength: 1,
              fillOpacity: isFilled ? 1 : 0,
              strokeOpacity: isFilled ? 0 : 1,
            }}
            transition={{
              pathLength: { duration: 0.52, delay: 0.04, ease: UI_EASE },
              fillOpacity: { duration: 0.32, ease: UI_EASE },
              strokeOpacity: { duration: 0.24, delay: 0.08, ease: UI_EASE },
            }}
          />

          {/* Letter P (masked cutout) + Lightning Trace */}
          <motion.path
            d={PATH_P}
            fill={primaryInk}
            mask="url(#intro-ips-p-mask)"
            initial={{ fillOpacity: 0 }}
            animate={{ fillOpacity: isFilled ? 1 : 0 }}
            transition={{
              fillOpacity: { duration: 0.32, delay: 0.04, ease: UI_EASE },
            }}
          />
          <motion.path
            d={PATH_P}
            fill="none"
            stroke={tracePrimary}
            strokeWidth="1.8"
            strokeLinejoin="round"
            initial={{ pathLength: 0, strokeOpacity: 1 }}
            animate={{
              pathLength: 1,
              strokeOpacity: isFilled ? 0 : 1,
            }}
            transition={{
              pathLength: { duration: 0.6, delay: 0.1, ease: UI_EASE },
              strokeOpacity: { duration: 0.24, delay: 0.08, ease: UI_EASE },
            }}
          />
          <motion.path
            d={PATH_BOLT}
            fill="none"
            stroke="#F8F32B"
            strokeWidth="1.6"
            strokeLinejoin="round"
            initial={{ pathLength: 0, strokeOpacity: 1 }}
            animate={{
              pathLength: 1,
              strokeOpacity: isFilled ? 0 : 1,
            }}
            transition={{
              pathLength: { duration: 0.42, delay: 0.24, ease: UI_EASE },
              strokeOpacity: { duration: 0.24, delay: 0.08, ease: UI_EASE },
            }}
          />

          {/* Letter S: Trace Outline -> Fill */}
          <motion.path
            d={PATH_S}
            fill={accentOrange}
            stroke={accentOrange}
            strokeWidth="1.8"
            strokeLinejoin="round"
            initial={{ pathLength: 0, fillOpacity: 0, strokeOpacity: 1 }}
            animate={{
              pathLength: 1,
              fillOpacity: isFilled ? 1 : 0,
              strokeOpacity: isFilled ? 0 : 1,
            }}
            transition={{
              pathLength: { duration: 0.64, delay: 0.14, ease: UI_EASE },
              fillOpacity: { duration: 0.32, delay: 0.06, ease: UI_EASE },
              strokeOpacity: { duration: 0.24, delay: 0.08, ease: UI_EASE },
            }}
          />

          {/* Flanking Rules & Wordmark */}
          <motion.line
            x1="8"
            y1="87.5"
            x2="26"
            y2="87.5"
            stroke={accentOrange}
            strokeWidth="1.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: isFilled ? 1 : 0,
              opacity: isFilled ? 1 : 0,
            }}
            transition={{ duration: 0.28, ease: UI_EASE }}
          />
          <motion.line
            x1="294"
            y1="87.5"
            x2="312"
            y2="87.5"
            stroke={accentOrange}
            strokeWidth="1.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: isFilled ? 1 : 0,
              opacity: isFilled ? 1 : 0,
            }}
            transition={{ duration: 0.28, ease: UI_EASE }}
          />

          <motion.text
            x="160"
            y="92.5"
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="15.5"
            fontWeight="700"
            letterSpacing="0.9"
            initial={{ opacity: 0, y: 4 }}
            animate={{
              opacity: isFilled ? 1 : 0,
              y: isFilled ? 0 : 4,
            }}
            transition={{ duration: 0.3, delay: 0.05, ease: UI_EASE }}
          >
            <tspan fill={primaryInk}>INTEGRATED </tspan>
            <tspan fill={accentOrange}>POWER </tspan>
            <tspan fill={primaryInk}>SYSTEMS</tspan>
          </motion.text>

          <motion.line
            x1="28"
            y1="98"
            x2="292"
            y2="98"
            stroke={midRule}
            strokeWidth="0.7"
            strokeOpacity="0.7"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: isFilled ? 1 : 0,
              opacity: isFilled ? 0.7 : 0,
            }}
            transition={{ duration: 0.3, delay: 0.06, ease: UI_EASE }}
          />

          <motion.line
            x1="26"
            y1="106"
            x2="64"
            y2="106"
            stroke={secondaryRule}
            strokeWidth="0.9"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: isFilled ? 1 : 0,
              opacity: isFilled ? 1 : 0,
            }}
            transition={{ duration: 0.28, delay: 0.08, ease: UI_EASE }}
          />
          <motion.line
            x1="256"
            y1="106"
            x2="294"
            y2="106"
            stroke={secondaryRule}
            strokeWidth="0.9"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: isFilled ? 1 : 0,
              opacity: isFilled ? 1 : 0,
            }}
            transition={{ duration: 0.28, delay: 0.08, ease: UI_EASE }}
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
            initial={{ opacity: 0 }}
            animate={{ opacity: isFilled ? 1 : 0 }}
            transition={{ duration: 0.28, delay: 0.1, ease: UI_EASE }}
          >
            POWERING HOMES &amp; INDUSTRIES
          </motion.text>
        </svg>
      </motion.div>
    </div>
  );
}
