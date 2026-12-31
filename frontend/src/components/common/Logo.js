'use client';

/**
 * Logo SSbLive — mark SVG inline (không phụ thuộc file tĩnh) + wordmark chữ.
 * size: xs(24) sm(32) md(40) lg(64) xl(96) — kích thước tổng khối mark.
 * showWordmark: hiện chữ "SSbLive" bên phải mark.
 * wordmarkClass: ghi đè class chữ (mặc định gradient hồng; truyền text-white cho nền tối).
 */
const SIZES = { xs: 24, sm: 32, md: 40, lg: 64, xl: 96 };

const Mark = ({ size = 32, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 512 512"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="SSbLive"
  >
    <defs>
      <linearGradient id="ssbLogoBg" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#E91E63" />
        <stop offset="0.55" stopColor="#F06292" />
        <stop offset="1" stopColor="#FF4081" />
      </linearGradient>
      <linearGradient id="ssbLogoInner" x1="128" y1="176" x2="256" y2="316" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#880E4F" />
        <stop offset="1" stopColor="#AD1457" />
      </linearGradient>
      <linearGradient id="ssbLogoShine" x1="0" y1="0" x2="0" y2="512" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.22" />
        <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>

    <rect x="32" y="32" width="448" height="448" rx="104" fill="url(#ssbLogoBg)" />
    <rect x="32" y="32" width="448" height="448" rx="104" fill="url(#ssbLogoShine)" />

    <path
      d="M192 384 C96 304 64 240 64 192 C64 140 104 104 152 104 C170 104 186 112 192 122 C198 112 214 104 232 104 C280 104 320 140 320 192 C320 240 288 304 192 384 Z"
      fill="#FFFFFF"
    />
    <path
      d="M192 316 C144 276 128 244 128 220 C128 194 148 176 170 176 C179 176 187 180 192 186 C197 180 205 176 214 176 C236 176 256 194 256 220 C256 244 240 276 192 316 Z"
      fill="url(#ssbLogoInner)"
    />
    <path
      d="M330 176 C374 186 406 218 416 262"
      stroke="#FFFFFF"
      strokeOpacity="0.95"
      strokeWidth="24"
      strokeLinecap="round"
    />
    <path
      d="M330 118 C402 134 450 184 464 254"
      stroke="#FFFFFF"
      strokeOpacity="0.6"
      strokeWidth="20"
      strokeLinecap="round"
    />
  </svg>
);

const TEXT_SIZES = { xs: 'text-sm', sm: 'text-base', md: 'text-lg', lg: 'text-2xl', xl: 'text-4xl' };

export default function Logo({ size = 'sm', showWordmark = true, wordmarkClass = 'text-gradient-primary', className = '' }) {
  const px = SIZES[size] ?? 32;
  const textClass = TEXT_SIZES[size] ?? 'text-base';

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <Mark size={px} />
      {showWordmark && (
        <span className="font-extrabold tracking-tight flex items-center">
          <span className={`${textClass} ${wordmarkClass}`}>SSbLive</span>
          <span
            className="ml-1 rounded-full animate-pulse-soft"
            style={{ width: px / 6, height: px / 6, background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}
            aria-hidden="true"
          />
        </span>
      )}
    </span>
  );
}
