export const Divider = () => (
  <svg className="orn" viewBox="0 0 180 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M4 11h62M114 11h62" /><circle cx="70" cy="11" r="2" fill="currentColor" /><circle cx="110" cy="11" r="2" fill="currentColor" />
    <path d="M90 1 Q91 10 100 11 Q91 12 90 21 Q89 12 80 11 Q89 10 90 1Z" fill="currentColor" />
  </svg>
);

export const Sparkle = ({ className = 'spk' }) => (
  <svg className={className} viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0 Q11 9 20 10 Q11 11 10 20 Q9 11 0 10 Q9 9 10 0Z" fill="currentColor" /></svg>
);

/* fine-line lily for the page corners */
export const Lily = ({ className }) => (
  <svg className={className} viewBox="0 0 220 260" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M40 258 C70 200 90 150 120 96" />
    <path d="M120 96 C98 70 86 44 90 16 C108 36 118 62 120 96Z" fill="var(--petal)" />
    <path d="M120 96 C140 66 164 50 196 46 C182 70 156 88 120 96Z" fill="var(--petal)" />
    <path d="M120 96 C94 90 66 96 40 116 C70 124 98 116 120 96Z" fill="var(--petal)" />
    <path d="M120 96 C132 74 150 60 170 58 M120 96 C110 76 104 56 106 36 M120 96 C100 98 80 104 64 112" strokeWidth=".6" />
    <path d="M120 96 l14 -30 M120 96 l4 -34 M120 96 l-10 -30" strokeWidth=".7" />
    <circle cx="134" cy="66" r="3" fill="currentColor" /><circle cx="124" cy="62" r="3" fill="currentColor" /><circle cx="110" cy="66" r="3" fill="currentColor" />
    <path d="M78 176 C50 170 30 150 22 124 C50 132 70 150 78 176Z" fill="var(--leaf)" />
    <path d="M92 150 C112 132 140 126 166 132 C146 152 118 160 92 150Z" fill="var(--leaf)" />
    <path d="M64 212 C40 214 20 204 6 186 C32 182 52 192 64 212Z" fill="var(--leaf)" />
    <path d="M150 30 C146 14 152 4 162 0 C166 14 160 26 150 30Z" fill="var(--petal)" />
    <path d="M120 96 C132 60 140 40 150 30" strokeWidth=".8" />
  </svg>
);

/* tarot-style roman numerals for card headers */
export const roman = (n) => [['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]].reduce((acc, [r, v]) => { while (n >= v) { acc += r; n -= v; } return acc; }, '');
