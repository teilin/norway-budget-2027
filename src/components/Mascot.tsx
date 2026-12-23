/**
 * "Onkel Støre" – a satirical cartoon caricature of the prime minister, Jonas Gahr Støre:
 * tall and slim, long face, silver swept-back hair, dark suit, red tie and a rose pin.
 * Original drawing. Everything he "says" on the site is labelled satire.
 */
export type Mood = 'happy' | 'worried' | 'shocked' | 'thinking' | 'smug'

const SKIN = '#f3c9a4'
const SKIN_SHADE = '#e2ad86'
const HAIR = '#c9ccd1'
const HAIR_SHADE = '#9ea3ab'
const SUIT = '#22283a'
const INK = '#1a1a1a'

export function Mascot({ mood = 'happy', size = 220, coin = true, className = '' }: {
  mood?: Mood; size?: number; coin?: boolean; className?: string
}) {
  const brows: Record<Mood, [string, string]> = {
    happy: ['M72 70 Q82 63 93 67', 'M107 67 Q118 63 128 70'],
    smug: ['M72 70 L93 69', 'M107 66 Q118 58 128 64'],
    worried: ['M72 66 Q82 68 93 74', 'M107 74 Q118 68 128 66'],
    shocked: ['M72 60 Q82 52 93 57', 'M107 57 Q118 52 128 60'],
    thinking: ['M72 68 Q82 66 93 69', 'M107 64 Q118 57 128 62'],
  }
  const eyeOpen = mood === 'shocked' ? 7 : 5.5
  const pdx = mood === 'thinking' ? 2 : 0
  const pdy = mood === 'thinking' ? -2 : mood === 'worried' ? 1.5 : 0

  return (
    <svg
      className={`olje ${className} mood-${mood}`}
      width={size}
      height={size * 1.2}
      viewBox="0 0 200 240"
      role="img"
      aria-label={`Onkel Støre, satirisk karikatur av statsministeren (${mood})`}
    >
      {/* legs + shoes */}
      <path d="M78 196 L74 228 M122 196 L126 228" stroke={INK} strokeWidth="22" strokeLinecap="round" />
      <path d="M78 196 L74 228 M122 196 L126 228" stroke={SUIT} strokeWidth="14" strokeLinecap="round" />
      <ellipse cx="70" cy="232" rx="17" ry="6.5" fill={INK} />
      <ellipse cx="130" cy="232" rx="17" ry="6.5" fill={INK} />

      {/* suit jacket */}
      <path d="M58 206 Q54 160 72 146 L128 146 Q146 160 142 206 Z" fill={SUIT} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      {/* shirt + tie */}
      <path d="M86 146 L100 182 L114 146 Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M96 150 L104 150 L102 156 L106 178 L100 186 L94 178 L98 156 Z" fill="#c8102e" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {/* lapels */}
      <path d="M86 146 L94 170 L80 160 Z M114 146 L106 170 L120 160 Z" fill="#323a52" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {/* rose pin */}
      <g transform="translate(124 162)">
        <circle r="5.5" fill="#c8102e" stroke={INK} strokeWidth="2" />
        <path d="M-2.5 -1 Q0 -4 2.5 -1 Q0 2 -2.5 -1" fill="none" stroke="#7a0618" strokeWidth="1.3" />
        <path d="M0 5.5 L-1 11" stroke="#2a7a3a" strokeWidth="2" />
      </g>
      <circle cx="100" cy="194" r="2.6" fill={INK} />

      {/* left arm: open-palm "trust me" gesture */}
      <path d="M62 158 Q38 168 36 192" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
      <path d="M62 158 Q38 168 36 192" fill="none" stroke={SUIT} strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="35" cy="198" rx="8" ry="9" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      {/* right arm raised with a coin */}
      <path d="M138 158 Q166 154 168 130" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
      <path d="M138 158 Q166 154 168 130" fill="none" stroke={SUIT} strokeWidth="10" strokeLinecap="round" />
      <circle cx="168" cy="125" r="8.5" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      {coin && (
        <g className="olje-coin">
          <circle cx="170" cy="104" r="14" fill="#f5c518" stroke={INK} strokeWidth="4" />
          <text x="170" y="110" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="16" fill={INK}>kr</text>
        </g>
      )}

      {/* neck */}
      <rect x="90" y="128" width="20" height="20" fill={SKIN_SHADE} stroke={INK} strokeWidth="3.5" />

      {/* ears */}
      <ellipse cx="60" cy="90" rx="8" ry="12" fill={SKIN} stroke={INK} strokeWidth="4" />
      <ellipse cx="140" cy="90" rx="8" ry="12" fill={SKIN} stroke={INK} strokeWidth="4" />

      {/* long face with a strong chin */}
      <path
        d="M62 72 Q60 40 100 36 Q140 40 138 72 L136 104 Q134 128 112 138 Q100 143 88 138 Q66 128 64 104 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M96 134 Q100 137 104 134" fill="none" stroke={SKIN_SHADE} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M76 104 Q74 114 79 122 M124 104 Q126 114 121 122" fill="none" stroke={SKIN_SHADE} strokeWidth="2.5" strokeLinecap="round" />

      {/* silver hair: full, swept back with a side part */}
      <path
        d="M58 80 Q52 44 74 30 Q96 16 124 24 Q146 32 144 62 Q142 74 138 80 Q134 58 122 50 Q106 42 86 48 Q70 54 64 82 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path d="M80 40 Q100 30 128 36 M76 50 Q98 38 126 44 M70 34 Q74 28 82 26" fill="none" stroke={HAIR_SHADE} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M78 34 Q76 42 72 54" fill="none" stroke={HAIR_SHADE} strokeWidth="3" strokeLinecap="round" />

      {/* eyes */}
      {mood === 'smug' ? (
        <>
          <path d="M74 82 Q82 78 90 82" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <path d="M110 82 Q118 78 126 82" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="82" cy="82" rx="8" ry={eyeOpen + 1.5} fill="#fff" stroke={INK} strokeWidth="3" />
          <ellipse cx="118" cy="82" rx="8" ry={eyeOpen + 1.5} fill="#fff" stroke={INK} strokeWidth="3" />
          <circle className="pupil" cx={83 + pdx} cy={83 + pdy} r={mood === 'shocked' ? 2.5 : 3.5} fill="#3a5f8f" />
          <circle className="pupil" cx={117 + pdx} cy={83 + pdy} r={mood === 'shocked' ? 2.5 : 3.5} fill="#3a5f8f" />
        </>
      )}
      {/* dark, expressive eyebrows */}
      <path d={brows[mood][0]} fill="none" stroke="#3b3b40" strokeWidth="5.5" strokeLinecap="round" />
      <path d={brows[mood][1]} fill="none" stroke="#3b3b40" strokeWidth="5.5" strokeLinecap="round" />

      {/* long straight nose */}
      <path d="M100 82 Q97 98 94 104 Q99 108 106 104" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* mouth */}
      {mood === 'happy' && (
        <path d="M80 114 Q100 132 120 114 Q100 120 80 114 Z" fill="#fff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      )}
      {mood === 'smug' && (
        <path d="M82 114 Q102 128 122 110 Q102 118 82 114 Z" fill="#fff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      )}
      {mood === 'worried' && <path d="M84 120 Q92 113 100 118 Q108 123 116 116" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />}
      {mood === 'shocked' && <ellipse cx="100" cy="120" rx="9" ry="11" fill="#6b1d1d" stroke={INK} strokeWidth="3.5" />}
      {mood === 'thinking' && <path d="M88 118 Q100 116 114 114" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />}

      {(mood === 'worried' || mood === 'shocked') && (
        <g className="sweat">
          <path d="M50 64 q-6 10 0 14 q6 -4 0 -14z" fill="#7cc6ff" stroke={INK} strokeWidth="2" />
          <path d="M150 56 q-5 8 0 11 q5 -3 0 -11z" fill="#7cc6ff" stroke={INK} strokeWidth="2" />
        </g>
      )}
      {mood === 'thinking' && (
        <text x="150" y="44" fontFamily="Bangers, sans-serif" fontSize="34" fill={INK}>?</text>
      )}
    </svg>
  )
}
