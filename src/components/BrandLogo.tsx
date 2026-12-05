import { useId } from 'react';

/**
 * Invoke Tech brand logo: inline SVG, renders immediately with zero layout shift.
 * Recolored in Champagne Gold & Brushed Platinum on dark backgrounds,
 * and Deep Bronze & Charcoal Obsidian on light backgrounds.
 */
export interface BrandLogoProps {
  variant?: 'mark' | 'lockup';
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

type LogoTheme = NonNullable<BrandLogoProps['theme']>;
type LogoSize = NonNullable<BrandLogoProps['size']>;

interface LogoPalette {
  stem: string;
  signalStart: string;
  signalEnd: string;
  wordPrimary: string;
  wordSecondary: string;
}

const PALETTE: Record<LogoTheme, LogoPalette> = {
  dark: {
    stem: '#D4B16A',
    signalStart: '#D4B16A',
    signalEnd: '#EDEAE2',
    wordPrimary: '#F4F3EF',
    wordSecondary: '#9A9CA8',
  },
  light: {
    stem: '#8C6825',
    signalStart: '#8C6825',
    signalEnd: '#1E222B',
    wordPrimary: '#0C0D12',
    wordSecondary: '#525560',
  },
};

const MARK_SIZE: Record<LogoSize, number> = { sm: 24, md: 36, lg: 64 };
const LOCKUP_HEIGHT: Record<LogoSize, number> = { sm: 28, md: 36, lg: 56 };

const VIEWBOX_H = 64;
const LOCKUP_VIEWBOX_W = 276;

const STEM_PATH = 'M6.25 54H16.25L27.25 10H17.25Z';
const BAR_PATHS = [
  'M20.75 54H27.75L31.75 38L23.75 42Z',
  'M30.75 54H37.75L44.25 28L36.25 32Z',
  'M40.75 54H47.75L56.75 18L48.75 22Z',
] as const;

interface Glyph {
  x: number;
  d: string;
  tone: 'primary' | 'secondary';
  evenOdd?: boolean;
}

const GLYPH_E = 'M0 0H14V4H4V8H12V12H4V16H14V20H0Z';
const WORDMARK: readonly Glyph[] = [
  { x: 0, tone: 'primary', d: 'M0 0H4V20H0Z' },
  { x: 7.5, tone: 'primary', d: 'M0 20V0H4.5L12 13V0H16V20H11.5L4 7V20Z' },
  { x: 27, tone: 'primary', d: 'M0 0H4.3L8.5 14.5L12.7 0H17L10.6 20H6.4Z' },
  {
    x: 47.5,
    tone: 'primary',
    evenOdd: true,
    d: 'M5 0H13A5 5 0 0 1 18 5V15A5 5 0 0 1 13 20H5A5 5 0 0 1 0 15V5A5 5 0 0 1 5 0ZM5.5 4H12.5A1.5 1.5 0 0 1 14 5.5V14.5A1.5 1.5 0 0 1 12.5 16H5.5A1.5 1.5 0 0 1 4 14.5V5.5A1.5 1.5 0 0 1 5.5 4Z',
  },
  { x: 69, tone: 'primary', d: 'M0 0H4V8.2L10.6 0H15.8L8.2 9.4L16 20H10.8L5.4 12.6L4 14.3V20H0Z' },
  { x: 88.5, tone: 'primary', d: GLYPH_E },
  { x: 111.5, tone: 'secondary', d: 'M0 0H15V4H9.5V20H5.5V4H0Z' },
  { x: 130, tone: 'secondary', d: GLYPH_E },
  {
    x: 147.5,
    tone: 'secondary',
    d: 'M5 0H16V4H5.5A1.5 1.5 0 0 0 4 5.5V14.5A1.5 1.5 0 0 0 5.5 16H16V20H5A5 5 0 0 1 0 15V5A5 5 0 0 1 5 0Z',
  },
  { x: 167, tone: 'secondary', d: 'M0 0H4V8H12V0H16V20H12V12H4V20H0Z' },
];

export function BrandLogo({
  variant = 'mark',
  theme = 'dark',
  size = 'md',
  animated = false,
  className,
}: BrandLogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradientId = `itk-signal-${uid}`;
  const titleId = `itk-title-${uid}`;

  const palette = PALETTE[theme];
  const isLockup = variant === 'lockup';
  const height = isLockup ? LOCKUP_HEIGHT[size] : MARK_SIZE[size];
  const viewBoxW = isLockup ? LOCKUP_VIEWBOX_W : VIEWBOX_H;
  const width = Math.round((height * viewBoxW) / VIEWBOX_H);

  const classes = [
    'brand-logo',
    `brand-logo--${variant}`,
    animated ? 'brand-logo--animated' : null,
    className ?? null,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${viewBoxW} ${VIEWBOX_H}`}
      width={width}
      height={height}
      role="img"
      aria-labelledby={titleId}
      focusable="false"
      className={classes}
    >
      <title id={titleId}>Invoke Tech</title>
      <defs>
        <linearGradient
          id={gradientId}
          x1="20.75"
          y1="54"
          x2="56.75"
          y2="18"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={palette.signalStart} />
          <stop offset="1" stopColor={palette.signalEnd} />
        </linearGradient>
      </defs>

      <g className="brand-logo__mark">
        <path className="brand-logo__stem" d={STEM_PATH} fill={palette.stem} />
        {BAR_PATHS.map((d, index) => (
          <path
            key={d}
            className={`brand-logo__bar brand-logo__bar--${index + 1}`}
            d={d}
            fill={`url(#${gradientId})`}
          />
        ))}
      </g>

      {isLockup ? (
        <g className="brand-logo__wordmark" transform="translate(72 21) scale(1.1)">
          {WORDMARK.map((glyph) => (
            <path
              key={glyph.x}
              transform={`translate(${glyph.x} 0)`}
              d={glyph.d}
              fill={glyph.tone === 'primary' ? palette.wordPrimary : palette.wordSecondary}
              fillRule={glyph.evenOdd ? 'evenodd' : undefined}
            />
          ))}
        </g>
      ) : null}
    </svg>
  );
}

export default BrandLogo;
