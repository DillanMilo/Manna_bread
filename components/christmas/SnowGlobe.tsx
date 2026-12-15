import styles from './ChristmasGift.module.css';

export function SnowGlobe() {
  return (
    <svg aria-hidden="true" viewBox="0 0 340 254" className={styles.globe}>
      <defs>
        <clipPath id="globe-glass"><circle cx="170" cy="116" r="110" /></clipPath>
        <linearGradient id="globe-sky" x2="0" y2="1">
          <stop stopColor="#122e31" />
          <stop offset=".55" stopColor="#567975" />
          <stop offset="1" stopColor="#f7cea1" />
        </linearGradient>
        <linearGradient id="globe-brass">
          <stop stopColor="#8f6032" />
          <stop offset=".17" stopColor="#f3ce83" />
          <stop offset=".32" stopColor="#fff0bd" />
          <stop offset=".6" stopColor="#cb9951" />
          <stop offset=".84" stopColor="#f4d294" />
          <stop offset="1" stopColor="#916335" />
        </linearGradient>
        <radialGradient id="globe-edge">
          <stop offset=".73" stopColor="#fdffe9" stopOpacity="0" />
          <stop offset=".95" stopColor="#ecfeec" stopOpacity=".2" />
          <stop offset="1" stopColor="#fef6ce" stopOpacity=".53" />
        </radialGradient>
        <radialGradient id="globe-light">
          <stop stopColor="#fffddd" />
          <stop offset="1" stopColor="#ffb44d" />
        </radialGradient>
        <pattern id="globe-flurries" patternUnits="userSpaceOnUse" width="83" height="72" patternTransform="skewX(6.34)">
          <g fill="#fffbed">
            <circle cx="5" cy="9" r="1.2" /><circle cx="40" cy="55" r="1.4" />
            <circle cx="54" cy="4" r=".8" /><circle cx="28" cy="24" r=".65" />
            <circle cx="75" cy="39" r="1" /><circle cx="10" cy="49" r=".8" />
            <circle cx="58" cy="29" r="1.6" /><circle cx="23" cy="66" r=".9" />
          </g>
        </pattern>
        <path id="globe-star" d="M0-9Q1-1 6 0Q1 1 0 9Q-1 1-6 0Q-1-1 0-9" fill="#ffe6a5" />
        <g id="globe-fir">
          <path fill="#183c36" d="M0 0L-9 24l4-2-11 22 7-3-13 24 10-4-16 27q27-7 56 0L12 61l10 4L9 41l7 3L5 22l4 2Z" />
          <path fill="#e0e9d9" d="M0 0L-8 22l8-8 8 8ZM-5 23l-9 18 11-10 4 2 4-5 7 9-7-15-5 3ZM-9 41l-12 23 14-12 7 2 6-6 12 10-9-17-10 5ZM-12 62l-14 24 17-13 7 3 7-7 8 5 11 7-12-19-10 4-6-2Z" />
          <path d="M-10 37Q-3 44 10 36M-16 56Q0 67 16 55M-20 77Q0 86 19 73" fill="none" stroke="#ffd681" strokeWidth="3.6" strokeDasharray=".1 9" strokeLinecap="round" />
        </g>
        <g id="globe-window">
          <path fill="#405348" d="M-13 0h26v23h-26z" />
          <path fill="url(#globe-light)" stroke="#8b6036" strokeWidth="1.3" d="M-8 0H8v22H-8z" />
          <path d="M0 0v22M-8 8H8M-8 15H8" stroke="#976139" strokeWidth=".9" />
          <path d="M-10 23H10" stroke="#fff9e5" strokeWidth="2" strokeLinecap="round" />
        </g>
      </defs>

      <g className={styles.stars}>
        <use href="#globe-star" transform="translate(40 76) scale(1.35)" />
        <use href="#globe-star" transform="translate(64 42) scale(.6)" />
        <use href="#globe-star" transform="translate(24 134) scale(.5)" />
        <use href="#globe-star" transform="translate(51 165) scale(.8)" />
        <use href="#globe-star" transform="translate(288 55) scale(.7)" />
        <use href="#globe-star" transform="translate(308 112) scale(1.3)" />
        <use href="#globe-star" transform="translate(325 89) scale(.5)" />
        <use href="#globe-star" transform="translate(281 180) scale(.65)" />
      </g>

      <g clipPath="url(#globe-glass)">
        <circle cx="170" cy="116" r="110" fill="url(#globe-sky)" />
        <path fill="#ffedb8" d="M195 29a15 15 0 1 0 17 20 17 17 0 0 1-17-20Z" />
        <use href="#globe-star" transform="translate(137 44) scale(.8)" />
        <use href="#globe-star" transform="translate(166 61) scale(.55)" />
        <use href="#globe-star" transform="translate(229 63) scale(.6)" />
        <path fill="#f3f3df" d="M58 160q61-10 111 11t120-18v79H58Z" />
        <g opacity=".7">
          <use href="#globe-fir" transform="translate(85 68) scale(.77 1.2)" />
          <use href="#globe-fir" transform="translate(249 71) scale(.78 1.13)" />
        </g>

        {/* The stepped parapet, shuttered windows and compass on Commerce Street. */}
        <path fill="#ead8b9" stroke="#385045" strokeWidth="3" d="M93 184V105h31V92l32-8v-6h28v6l32 8v13h31v79Z" />
        <path fill="none" stroke="#fff9e7" strokeWidth="4" strokeLinejoin="round" d="M93 102h28V89l32-8v-6h34v6l32 8v13h28" />
        <image href="/images/manna-wordmark.png" x="148" y="87" width="44" height="14" style={{ filter: 'brightness(.24)' }} />
        <circle cx="170" cy="115" r="8" fill="none" stroke="#b48542" strokeWidth="1.5" />
        <path d="M170 104l2 9 9 2-9 2-2 9-2-9-9-2 9-2Z" fill="#485846" />
        {[109, 140, 200, 231].map((x) => (
          <g key={x}>
            <use href="#globe-window" x={x} y="111" />
            <use href="#globe-window" x={x} y="149" />
          </g>
        ))}
        <path d="M157 184v-31q13-12 26 0v31" fill="url(#globe-light)" stroke="#583e2e" strokeWidth="4" />
        <path d="M170 148v36m-12-17h24" stroke="#64452e" strokeWidth="2.5" />
        <circle cx="170" cy="162" r="6.5" stroke="#35503c" strokeWidth="4" fill="none" />
        <path fill="#ad392c" d="M165 151l10 5v-5l-10 5Z" />
        <path d="M99 137q17 12 35 0 18 12 36 0 18 12 36 0 18 12 35 0" stroke="#365337" strokeWidth="4" fill="none" />
        <path d="M99 137q17 12 35 0 18 12 36 0 18 12 36 0 18 12 35 0" stroke="#ffdc83" strokeWidth="2.5" strokeDasharray=".1 6" strokeLinecap="round" fill="none" />
        <use href="#globe-fir" transform="translate(93 101) scale(1 1.07)" />
        <use href="#globe-fir" transform="translate(245 90) scale(1.06 1.2)" />
        <use href="#globe-fir" transform="translate(119 138) scale(.55 .62)" />
        <use href="#globe-fir" transform="translate(218 142) scale(.52 .56)" />
        <path fill="#fff8e7" d="M61 184q36-10 85-2t66-1q30-6 65 4v45H61Z" />
        <path fill="#c9d9cf" d="M157 184q-22 6 6 12t-9 17h41q13-12-16-17t-7-12Z" />
        <path fill="#d5ded3" d="M77 197q23-13 71 2-31-4-56 10ZM197 203q49-19 69-9l-14 12Z" />
        <rect className={styles.snow} x="45" y="-72" width="245" height="300" fill="url(#globe-flurries)" />
      </g>
      <circle cx="170" cy="116" r="110" stroke="#ffe6ac" strokeWidth="1.5" fill="url(#globe-edge)" />
      <path d="M75 91a99 99 0 0 1 44-59M131 26l9-3M267 99q6 23-3 46" fill="none" stroke="white" opacity=".6" strokeWidth="3" strokeLinecap="round" />

      <ellipse cx="170" cy="246" rx="99" ry="6" fill="#14271d" opacity=".6" />
      <path fill="url(#globe-brass)" d="M105 207h130l14 34q-79 12-158 0Z" />
      <path fill="#523a27" d="M103 214h134l9 22q-76 9-152 0Z" />
      <path d="M101 209q69 5 138 0M90 240q80 11 160 0" stroke="url(#globe-brass)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M116 227h40m28 0h40" stroke="#e6ba71" />
      <use href="#globe-star" transform="translate(170 227)" />
    </svg>
  );
}
