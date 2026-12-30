// 見本用に描いた絵。写真や外部の画像は使わない。
type Cat = { fur: string; ear?: string; patch?: string }

const Face = ({ fur, ear = '#e8a5a0', patch }: Cat) => (
  <g>
    <path d="M62 62 66 24 92 44zM138 62 134 24 108 44z" fill={fur} />
    <path d="M69 48 70 34 81 43zM131 48 130 34 119 43z" fill={ear} />
    <ellipse cx="100" cy="72" rx="42" ry="34" fill={fur} />
    {patch && <path d="M100 38c22 0 40 13 42 32-14 4-34-6-42-32z" fill={patch} />}
    <path d="M78 70q6-7 12 0M110 70q6-7 12 0" fill="none" stroke="#2b2320" strokeWidth="3" strokeLinecap="round" />
    <path d="M96 80h8l-4 4z" fill="#b5534c" />
    <path d="M100 84q-5 6-10 2M100 84q5 6 10 2M52 76l17 3M52 87l17-2M148 76l-17 3M148 87l-17-2" fill="none" stroke="#2b2320" strokeWidth="2" strokeLinecap="round" />
  </g>
)

/** 大きなカップに入った猫 */
export const CatInCup = ({ fur, patch }: Cat) => (
  <svg viewBox="0 0 200 180" role="img" aria-label="コーヒーカップに入った猫" style={{ display: 'block', width: '100%' }}>
    <ellipse cx="100" cy="166" rx="76" ry="8" fill="#5b3a29" opacity=".18" />
    <path d="M150 112q30-4 26 20t-34 20" fill="none" stroke="#5b3a29" strokeWidth="10" />
    <Face fur={fur} patch={patch} />
    <path d="M42 98h116q0 64-58 66-58-2-58-66z" fill="#5b3a29" />
    <ellipse cx="76" cy="100" rx="11" ry="8" fill={fur} /><ellipse cx="124" cy="100" rx="11" ry="8" fill={fur} />
    <circle cx="100" cy="134" r="7" fill="#f2dfc4" />
    <circle cx="88" cy="124" r="3.5" fill="#f2dfc4" /><circle cx="96" cy="119" r="3.5" fill="#f2dfc4" /><circle cx="104" cy="119" r="3.5" fill="#f2dfc4" /><circle cx="112" cy="124" r="3.5" fill="#f2dfc4" />
  </svg>
)

/** 猫の顔が付いたコーヒー豆の袋 */
export const BeanBag = ({ fur, patch, bag }: Cat & { bag: string }) => (
  <svg viewBox="0 0 200 130" role="img" aria-label="猫の顔が付いたコーヒー豆の袋" style={{ display: 'block', width: '100%' }}>
    <path d="M62 14h76l8 104q-46 8-92 0z" fill={bag} />
    <path d="M62 14h76l1 14H61z" fill="#2b2320" opacity=".25" />
    <g transform="translate(47 34) scale(.53)"><Face fur={fur} patch={patch} /></g>
    <ellipse cx="100" cy="102" rx="8" ry="5.5" fill="#3a2418" /><path d="M93 103q7-5 14-2" fill="none" stroke={bag} strokeWidth="1.5" />
  </svg>
)
