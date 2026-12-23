/**
 * Onkel Olje – an original mascot: a thrifty Norwegian troll in a top hat
 * who guards the oil fund vault and gets nervous whenever money leaves it.
 */
export type Mood = 'happy' | 'worried' | 'shocked' | 'thinking' | 'smug'

const SKIN = '#8fb36a'
const SKIN_DARK = '#6f9150'
const INK = '#1a1a1a'

export function OnkelOlje({ mood = 'happy', size = 220, coin = true, className = '' }: {
  mood?: Mood; size?: number; coin?: boolean; className?: string
}) {
  const brows: Record<Mood, [string, string]> = {
    happy: ['M62 66 Q75 58 88 64', 'M112 64 Q125 58 138 66'],
    smug: ['M62 64 L88 66', 'M112 62 Q125 54 138 60'],
    worried: ['M62 60 Q75 64 88 70', 'M112 70 Q125 64 138 60'],
    shocked: ['M62 54 Q75 46 88 52', 'M112 52 Q125 46 138 54'],
    thinking: ['M62 62 Q75 60 88 64', 'M112 58 Q125 52 138 58'],
  }
  const eyeR = mood === 'shocked' ? 11 : 8
  const pupilDy = mood === 'thinking' ? -3 : mood === 'worried' ? 2 : 0
  const pupilDx = mood === 'thinking' ? 3 : 0
  const mouth: Record<Mood, string> = {
    happy: 'M80 132 Q100 150 120 132',
    smug: 'M84 134 Q104 142 120 128',
    worried: 'M82 140 Q92 132 100 138 Q108 144 118 136',
    shocked: '',
    thinking: 'M88 138 L114 136',
  }

  return (
    <svg
      className={`olje ${className} mood-${mood}`}
      width={size}
      height={size * 1.2}
      viewBox="0 0 200 240"
      role="img"
      aria-label={`Onkel Olje (${mood})`}
    >
      {/* tail */}
      <path d="M150 200 Q190 205 185 170" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M185 170 q-10 -12 2 -18 q8 10 -2 18z" fill="#b08a4a" stroke={INK} strokeWidth="3" />
      {/* legs + shoes */}
      <rect x="72" y="205" width="18" height="22" fill="#3a3a6a" stroke={INK} strokeWidth="4" />
      <rect x="110" y="205" width="18" height="22" fill="#3a3a6a" stroke={INK} strokeWidth="4" />
      <ellipse cx="78" cy="230" rx="18" ry="8" fill={INK} />
      <ellipse cx="122" cy="230" rx="18" ry="8" fill={INK} />
      {/* body: red waistcoat */}
      <path d="M50 210 Q45 160 70 150 L130 150 Q155 160 150 210 Z" fill="#c8102e" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M100 152 L100 210" stroke={INK} strokeWidth="3" />
      <circle cx="108" cy="172" r="4" fill="#f5c518" stroke={INK} strokeWidth="2" />
      <circle cx="108" cy="190" r="4" fill="#f5c518" stroke={INK} strokeWidth="2" />
      {/* pocket watch chain */}
      <path d="M108 180 Q125 192 138 182" fill="none" stroke="#f5c518" strokeWidth="3" />
      {/* arms */}
      <path d="M55 165 Q30 175 34 196" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
      <path d="M55 165 Q30 175 34 196" fill="none" stroke="#c8102e" strokeWidth="8" strokeLinecap="round" />
      <circle cx="34" cy="200" r="9" fill={SKIN} stroke={INK} strokeWidth="4" />
      <path d="M145 165 Q172 160 172 138" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
      <path d="M145 165 Q172 160 172 138" fill="none" stroke="#c8102e" strokeWidth="8" strokeLinecap="round" />
      <circle cx="172" cy="134" r="9" fill={SKIN} stroke={INK} strokeWidth="4" />
      {coin && (
        <g className="olje-coin">
          <circle cx="174" cy="112" r="15" fill="#f5c518" stroke={INK} strokeWidth="4" />
          <text x="174" y="118" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="17" fill={INK}>kr</text>
        </g>
      )}
      {/* ears */}
      <path d="M48 88 L22 66 L52 74 Z" fill={SKIN} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M152 88 L178 66 L148 74 Z" fill={SKIN} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {/* head */}
      <circle cx="100" cy="96" r="54" fill={SKIN} stroke={INK} strokeWidth="5" />
      {/* beard */}
      <path
        d="M52 112 Q48 150 70 160 Q80 172 92 164 Q100 176 110 164 Q122 172 132 160 Q154 150 148 112 Q130 128 100 126 Q70 128 52 112 Z"
        fill="#eeeeee"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* mouth */}
      {mood === 'shocked' ? (
        <ellipse cx="100" cy="140" rx="10" ry="13" fill="#5a1010" stroke={INK} strokeWidth="4" />
      ) : (
        <path d={mouth[mood]} fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      )}
      {/* eyes */}
      <ellipse cx="76" cy="84" rx={eyeR + 3} ry={eyeR + 5} fill="#fff" stroke={INK} strokeWidth="4" />
      <ellipse cx="124" cy="84" rx={eyeR + 3} ry={eyeR + 5} fill="#fff" stroke={INK} strokeWidth="4" />
      <circle className="pupil" cx={78 + pupilDx} cy={87 + pupilDy} r={mood === 'shocked' ? 3 : 5} fill={INK} />
      <circle className="pupil" cx={122 + pupilDx} cy={87 + pupilDy} r={mood === 'shocked' ? 3 : 5} fill={INK} />
      {/* monocle */}
      <circle cx="124" cy="84" r="17" fill="none" stroke="#f5c518" strokeWidth="3" />
      <path d="M140 90 Q150 120 140 150" fill="none" stroke="#f5c518" strokeWidth="2" />
      {/* brows */}
      <path d={brows[mood][0]} fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d={brows[mood][1]} fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      {/* the famous troll nose */}
      <ellipse cx="100" cy="110" rx="17" ry="20" fill={SKIN_DARK} stroke={INK} strokeWidth="4" />
      <ellipse cx="94" cy="104" rx="4" ry="5" fill="#ffffff55" />
      {/* hair tufts */}
      <path d="M70 50 q-6 -14 6 -18 M84 44 q0 -14 10 -14" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* top hat with flag band */}
      <g transform="rotate(-8 108 40)">
        <ellipse cx="108" cy="46" rx="40" ry="9" fill={INK} />
        <rect x="84" y="2" width="48" height="44" rx="3" fill={INK} />
        <rect x="84" y="32" width="48" height="8" fill="#c8102e" />
        <rect x="84" y="34.5" width="48" height="3" fill="#fff" />
        <rect x="84" y="35.5" width="48" height="1.2" fill="#00205b" />
      </g>
      {/* sweat drops */}
      {(mood === 'worried' || mood === 'shocked') && (
        <g className="sweat">
          <path d="M40 60 q-6 10 0 14 q6 -4 0 -14z" fill="#7cc6ff" stroke={INK} strokeWidth="2" />
          <path d="M158 52 q-5 8 0 11 q5 -3 0 -11z" fill="#7cc6ff" stroke={INK} strokeWidth="2" />
        </g>
      )}
      {mood === 'thinking' && (
        <text x="160" y="40" fontFamily="Bangers, sans-serif" fontSize="34" fill={INK}>?</text>
      )}
    </svg>
  )
}
