// 仮のイラスト（SVG）。あとで本番用の絵に差し替える前提

export function HeroScene() {
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMaxYMax slice" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9E3D3" />
          <stop offset=".55" stopColor="#FCF1E4" />
          <stop offset="1" stopColor="#FFF9EF" />
        </linearGradient>
        <radialGradient id="h-glow" cx="0" cy="0" r="1" gradientTransform="translate(420 330) scale(640 430)">
          <stop offset="0" stopColor="#FFF9EF" stopOpacity=".96" />
          <stop offset="1" stopColor="#FFF9EF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="760" fill="url(#h-sky)" />
      <circle cx="1360" cy="110" r="46" fill="#FFE2A8" opacity=".8" />
      <g fill="#fff" opacity=".85">
        <ellipse cx="880" cy="130" rx="70" ry="20" />
        <ellipse cx="920" cy="114" rx="42" ry="24" />
        <ellipse cx="1320" cy="230" rx="66" ry="18" />
      </g>
      {/* 山 */}
      <path d="M560 440 Q740 280 920 360 T1220 320 T1440 350 V560 H560Z" fill="#E9CFB3" />
      <path d="M640 490 Q820 390 1000 440 T1300 410 T1440 430 V580 H640Z" fill="#D9B999" opacity=".8" />
      {/* 鳥居と神社 */}
      <g transform="translate(1120 330)">
        <rect x="-70" y="40" width="140" height="70" fill="#FFF4E2" stroke="#D9C3A5" strokeWidth="2" />
        <path d="M-92 44 0 -6 92 44Z" fill="#8B6F5A" />
        <rect x="-16" y="70" width="32" height="40" fill="#C9A27C" />
      </g>
      <g transform="translate(930 400)">
        <rect x="-10" y="20" width="12" height="130" fill="#D9574C" />
        <rect x="118" y="20" width="12" height="130" fill="#D9574C" />
        <path d="M-40 0 Q60 -14 160 0 L156 16 Q60 4 -36 16Z" fill="#C2554D" />
        <rect x="-22" y="30" width="164" height="12" fill="#D9574C" />
      </g>
      {/* 木（もみじと桜） */}
      <g>
        <rect x="700" y="470" width="7" height="60" fill="#9C7B5B" />
        <circle cx="703" cy="456" r="34" fill="#F0A06A" />
        <circle cx="684" cy="476" r="20" fill="#E8875A" />
        <rect x="1330" y="440" width="7" height="80" fill="#9C7B5B" />
        <circle cx="1333" cy="426" r="40" fill="#F5B8C4" />
        <circle cx="1356" cy="448" r="22" fill="#F0A3B3" />
        <rect x="830" y="500" width="5" height="34" fill="#9C7B5B" />
        <circle cx="832" cy="492" r="20" fill="#F3C25C" />
      </g>
      {/* 地面 */}
      <path d="M0 610 Q360 560 720 590 T1440 570 V760 H0Z" fill="#F1E2C8" />
      <path d="M560 760 Q760 610 1100 570 T1440 556 V760Z" fill="#F7EBD6" />
      {/* 家族（着物の子ども） */}
      <g transform="translate(990 520)">
        {/* ママ */}
        <circle cx="0" cy="0" r="16" fill="#F7D9C4" />
        <path d="M-17 -2q2-20 17-20t17 20q-6-10-17-10t-17 10Z" fill="#6B4B3A" />
        <path d="M-18 20q18-10 36 0l8 80h-52Z" fill="#9CC7B4" />
        <rect x="-16" y="100" width="8" height="36" rx="4" fill="#F7D9C4" />
        <rect x="8" y="100" width="8" height="36" rx="4" fill="#F7D9C4" />
        <path d="M16 44l34 20" stroke="#F7D9C4" strokeWidth="8" strokeLinecap="round" />
        {/* 着物の女の子 */}
        <g transform="translate(70 40)">
          <circle cx="0" cy="0" r="14" fill="#F7D9C4" />
          <path d="M-15 -2q2-16 15-16t15 16q-6-7-15-7t-15 7Z" fill="#3E3029" />
          <circle cx="11" cy="-12" r="5" fill="#F07C8C" />
          <path d="M-16 16q16-8 32 0l6 64h-44Z" fill="#E85B6F" />
          <rect x="-16" y="40" width="32" height="10" fill="#F6C75A" />
          <g fill="#fff" opacity=".7">
            <circle cx="-6" cy="62" r="3" />
            <circle cx="8" cy="70" r="3" />
          </g>
        </g>
        {/* パパと抱っこの赤ちゃん */}
        <g transform="translate(170 -30)">
          <circle cx="0" cy="0" r="18" fill="#F2CDB4" />
          <path d="M-18 -4q4-18 18-18t18 18q-8-8-18-8t-18 8Z" fill="#3E3029" />
          <path d="M-22 22q22-10 44 0l4 82h-52Z" fill="#6E8FB0" />
          <rect x="-16" y="104" width="12" height="62" rx="6" fill="#8B7A6A" />
          <rect x="4" y="104" width="12" height="62" rx="6" fill="#8B7A6A" />
          <ellipse cx="0" cy="50" rx="20" ry="16" fill="#FFF4E2" />
          <circle cx="0" cy="36" r="10" fill="#F7D9C4" />
        </g>
        {/* 袴の男の子 */}
        <g transform="translate(270 40)">
          <circle cx="0" cy="0" r="13" fill="#F2CDB4" />
          <path d="M-13 -2q2-14 13-14t13 14q-6-6-13-6t-13 6Z" fill="#3E3029" />
          <path d="M-14 14q14-6 28 0l2 26h-32Z" fill="#3E5C7E" />
          <path d="M-16 40h32l6 42h-44Z" fill="#7A6A9A" />
          <path d="M0 40v42" stroke="#5D4F7A" strokeWidth="2" />
        </g>
      </g>
      <rect width="1440" height="760" fill="url(#h-glow)" />
    </svg>
  );
}

export function TownStrip() {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="xMidYMax slice" className="block w-full h-[120px] -mt-20" aria-hidden="true">
      <g fill="#E9D7BC">
        <rect x="160" y="70" width="60" height="50" />
        <path d="M152 74 190 44 228 74Z" />
        <rect x="260" y="80" width="50" height="40" />
        <path d="M252 84 285 58 318 84Z" />
        <rect x="590" y="30" width="10" height="90" />
        <rect x="690" y="30" width="10" height="90" />
        <path d="M570 22 Q645 12 720 22 L716 34 Q645 26 574 34Z" />
        <rect x="582" y="42" width="126" height="8" />
        <rect x="900" y="74" width="56" height="46" />
        <path d="M892 78 928 50 964 78Z" />
        <rect x="1180" y="66" width="70" height="54" />
        <path d="M1170 70 1215 36 1260 70Z" />
      </g>
      <g fill="#EBCFB9">
        <circle cx="120" cy="96" r="22" />
        <circle cx="380" cy="94" r="26" />
        <circle cx="800" cy="92" r="28" />
        <circle cx="1060" cy="96" r="24" />
        <circle cx="1330" cy="92" r="28" />
      </g>
    </svg>
  );
}

export function Wave({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <svg
      className="w-wave"
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path d="M0 48V24Q180 0 360 20T720 22T1080 16T1440 26V48Z" fill={fill} />
    </svg>
  );
}
