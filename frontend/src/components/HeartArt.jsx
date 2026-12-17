// Curvas sobrepostas formam a ilustração da página inicial.
export default function HeartArt() {
  return (
    <svg className="heart-art" aria-hidden="true" viewBox="0 0 540 470" fill="none">
      <defs>
        <linearGradient id="spectrum" x1="0" y1="0" x2="1" y2=".55">
          <stop stopColor="var(--brand)" />
          <stop offset=".48" stopColor="var(--color-cyan-life)" />
          <stop offset=".84" stopColor="var(--color-vital-violet)" />
          <stop offset="1" stopColor="var(--highlight)" />
        </linearGradient>
        <filter id="bloom" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <path id="pulse" d="M27 238H164L185 212 204 258 234 155 263 310 291 221 306 238H513" />
      </defs>
      <g stroke="url(#spectrum)" className="heart-lines">
        {Array.from({ length: 49 }, (_, i) => {
          const t = i / 48
          return (
            <path key={i} opacity={0.42 + t * 0.42} strokeWidth={i % 8 ? 1 : 1.8}
              d={`M270 ${112 + 57*t}
                C${144 + 128*t} ${-42 + 106*t} ${-64 + 296*t} ${124 + 126*t} 270 ${420 - 79*t}
                C${608 - 95*t} ${143 - 70*t} ${390 - 247*t} ${-55 + 289*t} 270 ${112 + 57*t}Z`} />
          )
        })}
      </g>
      <g stroke="var(--brand)" strokeLinejoin="round">
        <use href="#pulse" filter="url(#bloom)" strokeWidth="6" opacity=".6" />
        <use href="#pulse" strokeWidth="3" className="pulse-line" />
        <circle cx="27" cy="238" r="5" fill="var(--canvas)" strokeWidth="2" />
        <circle cx="513" cy="238" r="6" fill="var(--brand)" />
      </g>
    </svg>
  )
}
