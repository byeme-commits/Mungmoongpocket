import type { DogDoll } from '../data/dogs';

interface DogPlushIllustrationProps {
  doll: DogDoll;
  showKeychain?: boolean;
  customTag?: string;
  className?: string;
}

export function DogPlushIllustration({
  doll,
  showKeychain = true,
  customTag,
  className = 'w-36 h-36',
}: DogPlushIllustrationProps) {
  const { visual } = doll;
  const rightEye = visual.rightEyeColor || visual.eyeColor;
  const bodyRx = visual.slimBody ? 22 : visual.longBody ? 32 : 27;
  const headRx = visual.fluffySilhouette ? 42 : 37;
  const headRy = visual.fluffySilhouette ? 36 : 33;

  return (
    <svg
      viewBox="0 0 180 190"
      className={className}
      role="img"
      aria-label={`${doll.name} 15cm 인형 일러스트`}
    >
      <defs>
        <filter id={`soft-shadow-${doll.id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#261F1B" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Gold Ball-Chain Keyring */}
      {showKeychain && (
        <g aria-hidden="true">
          <circle cx="90" cy="14" r="6" fill="none" stroke="#C7963E" strokeWidth="2.5" />
          <circle cx="90" cy="24" r="2" fill="#C7963E" />
          <circle cx="90" cy="29" r="2" fill="#C7963E" />
          <circle cx="90" cy="34" r="2" fill="#C7963E" />
          <rect x="86" y="36" width="8" height="5" rx="2" fill="#C7963E" />
        </g>
      )}

      {/* Ground plush shadow */}
      <ellipse cx="90" cy="168" rx="42" ry="7" fill="#261F1B" opacity="0.08" />

      <g filter={`url(#soft-shadow-${doll.id})`}>
        {/* Cute Side Tail */}
        <path
          d={
            visual.pattern === 'shiba-mask'
              ? 'M 116 144 Q 138 134 132 118 Q 124 114 116 128'
              : 'M 115 148 Q 134 142 132 130 Q 126 128 115 138'
          }
          fill={visual.coatColor}
          stroke="#261F1B"
          strokeOpacity="0.18"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Plush Sitting Body */}
        <ellipse
          cx="90"
          cy="137"
          rx={bodyRx}
          ry="28"
          fill={visual.coatColor}
          stroke="#261F1B"
          strokeOpacity="0.18"
          strokeWidth="1.8"
        />

        {/* Belly Patch */}
        <ellipse cx="90" cy="140" rx={bodyRx * 0.58} ry="18" fill={visual.bellyColor} />

        {/* Corgi / Border Collie White Chest */}
        {(visual.pattern === 'corgi-blaze' || visual.pattern === 'border-collie') && (
          <path d="M 74 116 Q 90 144 106 116 Z" fill="#FFFFFF" />
        )}

        {/* Front Paws */}
        <ellipse
          cx="73"
          cy="158"
          rx="8"
          ry="11"
          fill={visual.pattern === 'corgi-blaze' || visual.pattern === 'border-collie' ? '#FFFFFF' : visual.coatColor}
          stroke="#261F1B"
          strokeOpacity="0.18"
          strokeWidth="1.6"
        />
        <ellipse
          cx="107"
          cy="158"
          rx="8"
          ry="11"
          fill={visual.pattern === 'corgi-blaze' || visual.pattern === 'border-collie' ? '#FFFFFF' : visual.coatColor}
          stroke="#261F1B"
          strokeOpacity="0.18"
          strokeWidth="1.6"
        />

        {/* Paw stitch lines */}
        <path
          d="M 71 163 L 71 167 M 75 163 L 75 167 M 105 163 L 105 167 M 109 163 L 109 167"
          stroke="#261F1B"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Collar */}
        <path
          d="M 67 115 Q 90 124 113 115"
          fill="none"
          stroke={visual.collarColor}
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Collar Pendant (Default Heart, Taegeuk Charm, or Custom Engraved Name Tag) */}
        {customTag ? (
          <g>
            <rect
              x="66"
              y="120"
              width="48"
              height="16"
              rx="8"
              fill="#FDE68A"
              stroke="#B45309"
              strokeWidth="1.3"
            />
            <text
              x="90"
              y="131"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#451A03"
            >
              {customTag.slice(0, 6)}
            </text>
          </g>
        ) : visual.taegeukCharm ? (
          <g>
            <circle cx="90" cy="126" r="6" fill="#FFFFFF" stroke="#B45309" strokeWidth="1" />
            <path d="M 85.5 126 A 4.5 4.5 0 0 1 94.5 126 A 2.25 2.25 0 0 1 90 126 A 2.25 2.25 0 0 0 85.5 126 Z" fill="#DC2626" />
            <path d="M 94.5 126 A 4.5 4.5 0 0 1 85.5 126 A 2.25 2.25 0 0 0 90 126 A 2.25 2.25 0 0 1 94.5 126 Z" fill="#1D4ED8" />
          </g>
        ) : (
          <path
            d="M 90 131 C 90 131 84 126.5 84 123.5 C 84 121.8 85.5 120.5 87.2 120.5 C 88.4 120.5 89.4 121.2 90 122.2 C 90.6 121.2 91.6 120.5 92.8 120.5 C 94.5 120.5 96 121.8 96 123.5 C 96 126.5 90 131 90 131 Z"
            fill="#F59E0B"
            stroke="#78350F"
            strokeWidth="1"
          />
        )}

        {/* EARS (rendered behind or beside head depending on style) */}
        {visual.earStyle === 'pointed' && (
          <g>
            <path
              d="M 56 64 L 50 32 Q 66 40 74 52 Z"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M 58 58 L 54 39 L 68 50 Z" fill="#F2C8B6" opacity="0.6" />
            <path
              d="M 124 64 L 130 32 Q 114 40 106 52 Z"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M 122 58 L 126 39 L 112 50 Z" fill="#F2C8B6" opacity="0.6" />
          </g>
        )}

        {visual.earStyle === 'giant-chi' && (
          <g>
            <path
              d="M 55 68 L 36 30 Q 60 36 74 54 Z"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M 56 62 L 43 38 L 68 52 Z" fill="#F2C4B2" opacity="0.7" />
            <path
              d="M 125 68 L 144 30 Q 120 36 106 54 Z"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M 124 62 L 137 38 L 112 52 Z" fill="#F2C4B2" opacity="0.7" />
          </g>
        )}

        {visual.earStyle === 'bat' && (
          <g>
            <ellipse
              cx="56"
              cy="48"
              rx="13"
              ry="20"
              transform="rotate(-18 56 48)"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
            />
            <ellipse
              cx="56"
              cy="50"
              rx="7"
              ry="13"
              transform="rotate(-18 56 50)"
              fill="#EBC4B5"
              opacity="0.7"
            />
            <ellipse
              cx="124"
              cy="48"
              rx="13"
              ry="20"
              transform="rotate(18 124 48)"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
            />
            <ellipse
              cx="124"
              cy="50"
              rx="7"
              ry="13"
              transform="rotate(18 124 50)"
              fill="#EBC4B5"
              opacity="0.7"
            />
          </g>
        )}

        {visual.earStyle === 'round-pom' && (
          <g>
            <circle
              cx="52"
              cy="70"
              r="16"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.16"
              strokeWidth="1.6"
            />
            <circle
              cx="128"
              cy="70"
              r="16"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.16"
              strokeWidth="1.6"
            />
          </g>
        )}

        {/* HEAD */}
        {visual.fluffySilhouette ? (
          <g>
            <circle cx="64" cy="60" r="18" fill={visual.coatColor} />
            <circle cx="116" cy="60" r="18" fill={visual.coatColor} />
            <circle cx="90" cy="52" r="22" fill={visual.coatColor} />
            <ellipse
              cx="90"
              cy="76"
              rx={headRx}
              ry={headRy}
              fill={visual.coatColor}
              stroke="#261F1B"
              strokeOpacity="0.16"
              strokeWidth="1.8"
            />
          </g>
        ) : (
          <ellipse
            cx="90"
            cy="77"
            rx={headRx}
            ry={headRy}
            fill={visual.coatColor}
            stroke="#261F1B"
            strokeOpacity="0.18"
            strokeWidth="1.8"
          />
        )}

        {/* COAT PATTERNS ON FACE */}
        {visual.pattern === 'shiba-mask' && (
          <path
            d="M 55 84 Q 72 72 90 82 Q 108 72 125 84 Q 120 110 90 110 Q 60 110 55 84 Z"
            fill={visual.muzzleColor}
          />
        )}

        {visual.pattern === 'corgi-blaze' && (
          <path
            d="M 84 48 Q 90 44 96 48 L 100 84 Q 114 86 118 98 Q 90 114 62 98 Q 66 86 80 84 Z"
            fill="#FFFFFF"
          />
        )}

        {visual.pattern === 'border-collie' && (
          <path
            d="M 85 45 L 95 45 L 99 84 Q 115 86 118 100 Q 90 114 62 100 Q 65 86 81 84 Z"
            fill="#FFFFFF"
          />
        )}

        {visual.pattern === 'husky-mask' && (
          <g>
            <path
              d="M 57 76 Q 72 64 86 78 L 90 54 L 94 78 Q 108 64 123 76 Q 120 108 90 109 Q 60 108 57 76 Z"
              fill="#FFFFFF"
            />
            <path d="M 86 50 L 90 66 L 94 50 Z" fill="#FFFFFF" />
          </g>
        )}

        {visual.pattern === 'beagle-tricolor' && (
          <g>
            <path d="M 60 54 Q 76 50 86 64 Q 74 74 60 72 Z" fill="#262220" />
            <path
              d="M 85 50 L 95 50 L 99 84 Q 114 86 118 98 Q 90 112 62 98 Q 66 86 81 84 Z"
              fill="#FAF8F5"
            />
          </g>
        )}

        {visual.pattern === 'cavalier-blenheim' && (
          <g>
            <ellipse cx="70" cy="68" rx="14" ry="16" fill={visual.earColor} opacity="0.92" />
            <ellipse cx="110" cy="68" rx="14" ry="16" fill={visual.earColor} opacity="0.92" />
          </g>
        )}

        {visual.pattern === 'yorkie-bicolor' && (
          <ellipse cx="90" cy="78" rx="28" ry="26" fill={visual.muzzleColor} />
        )}

        {visual.pattern === 'frenchie-mask' && (
          <ellipse cx="90" cy="88" rx="19" ry="14" fill={visual.muzzleColor} opacity="0.88" />
        )}

        {/* FLOPPY / WAVY / DROP / SHAGGY EARS (rendered over head edges) */}
        {(visual.earStyle === 'floppy' || visual.earStyle === 'long-wavy' || visual.earStyle === 'shaggy') && (
          <g>
            <ellipse
              cx="50"
              cy={visual.earStyle === 'long-wavy' ? 86 : 80}
              rx={visual.earStyle === 'shaggy' ? 14 : 11}
              ry={visual.earStyle === 'long-wavy' ? 25 : 20}
              transform="rotate(10 50 80)"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
            />
            <ellipse
              cx="130"
              cy={visual.earStyle === 'long-wavy' ? 86 : 80}
              rx={visual.earStyle === 'shaggy' ? 14 : 11}
              ry={visual.earStyle === 'long-wavy' ? 25 : 20}
              transform="rotate(-10 130 80)"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
            />
          </g>
        )}

        {visual.earStyle === 'medium-drop' && (
          <g>
            <path
              d="M 58 55 Q 42 56 46 78 Q 56 76 62 64 Z"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
            />
            <path
              d="M 122 55 Q 138 56 134 78 Q 124 76 118 64 Z"
              fill={visual.earColor}
              stroke="#261F1B"
              strokeOpacity="0.18"
              strokeWidth="1.6"
            />
          </g>
        )}

        {/* Topknot Ribbon for Shih Tzu / Yorkie */}
        {visual.ribbonColor && (
          <g>
            <path d="M 90 45 L 78 39 L 78 51 Z" fill={visual.ribbonColor} />
            <path d="M 90 45 L 102 39 L 102 51 Z" fill={visual.ribbonColor} />
            <circle cx="90" cy="45" r="4" fill={visual.ribbonColor} stroke="#FFFFFF" strokeWidth="1" />
          </g>
        )}

        {/* Muzzle */}
        <ellipse
          cx="90"
          cy="89"
          rx={visual.pattern === 'schnauzer-beard' ? 18 : 14}
          ry={visual.pattern === 'schnauzer-beard' ? 15 : 11}
          fill={visual.muzzleColor}
        />

        {/* Tan / Cream Eyebrow Dots (Shiba, Corgi, Dachshund) */}
        {(visual.pattern === 'shiba-mask' || visual.pattern === 'corgi-blaze' || visual.pattern === 'black-tan') && (
          <g>
            <ellipse
              cx="75"
              cy="64"
              rx="4.2"
              ry="2.6"
              fill={visual.pattern === 'black-tan' ? '#C8804B' : '#FAF5EB'}
            />
            <ellipse
              cx="105"
              cy="64"
              rx="4.2"
              ry="2.6"
              fill={visual.pattern === 'black-tan' ? '#C8804B' : '#FAF5EB'}
            />
          </g>
        )}

        {/* Schnauzer Bushy Eyebrows */}
        {visual.pattern === 'schnauzer-beard' && (
          <g>
            <path d="M 65 65 Q 74 58 82 65" fill="none" stroke="#F3F4F6" strokeWidth="5" strokeLinecap="round" />
            <path d="M 98 65 Q 106 58 115 65" fill="none" stroke="#F3F4F6" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {/* Eyes (or Sapsaree Shaggy Bangs covering eyes) */}
        {visual.pattern === 'sapsaree-bangs' ? (
          <g>
            <path
              d="M 62 62 Q 75 78 88 64 Q 90 78 102 64 Q 112 78 120 62 Q 105 46 90 48 Q 75 46 62 62 Z"
              fill="#8C919B"
              stroke="#261F1B"
              strokeOpacity="0.16"
              strokeWidth="1.4"
            />
          </g>
        ) : (
          <g>
            <circle cx="75" cy="74" r="4.8" fill={visual.eyeColor} />
            <circle cx="73.4" cy="72.4" r="1.6" fill="#FFFFFF" />
            <circle cx="105" cy="74" r="4.8" fill={rightEye} />
            <circle cx="103.4" cy="72.4" r="1.6" fill="#FFFFFF" />
          </g>
        )}

        {/* Subtle Cheek Blush */}
        <ellipse cx="64" cy="83" rx="5" ry="2.8" fill="#F4A29E" opacity="0.32" />
        <ellipse cx="116" cy="83" rx="5" ry="2.8" fill="#F4A29E" opacity="0.32" />

        {/* Button Nose */}
        <ellipse cx="90" cy="84" rx="6" ry="4.2" fill={visual.noseColor} />
        <ellipse cx="88.5" cy="82.8" rx="1.8" ry="1" fill="#FFFFFF" opacity="0.45" />

        {/* Stitched Plush Mouth */}
        {visual.hasSmile ? (
          <path
            d="M 82 91 Q 90 98 98 91"
            fill="none"
            stroke="#261F1B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M 90 88 L 90 92 M 84 92 Q 87 95 90 92 Q 93 95 96 92"
            fill="none"
            stroke="#261F1B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  );
}
