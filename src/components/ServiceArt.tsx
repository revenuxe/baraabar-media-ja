function Globe({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none">
      <circle r="22" />
      <ellipse rx="10" ry="22" />
      <ellipse rx="22" ry="10" />
      <path d="M0-22V22M-22 0H22M-16-15H16M-16 15H16" />
    </g>
  );
}

function WindowBar() {
  return (
    <>
      <path d="M0 16H140" />
      {[9, 17, 25].map((x) => (
        <circle key={x} cx={x} cy="8" r="2" />
      ))}
    </>
  );
}

const ink = "#19191e";
const scenes = {
  seo: (
    <>
      <path
        fill="none"
        d="M8 92H57V123H137V95H205M30 31V73H81V108H169V50H196M58 46V60H149V79H181M108 80V143H52"
      />
      <Globe x={29} y={136} />
      <g className="art-motion">
        <path d="M88 72L50 110Q44 120 56 119L96 80Z" />
        <circle cx="113" cy="53" r="37" />
        <circle cx="113" cy="53" r="29" />
        <path d="M101 60L121 40M106 65L126 45" />
      </g>
      <circle cx="182" cy="134" r="21" />
      <path d="M169 137Q182 155 195 137" fill="none" />
      {[176, 188].map((x) => (
        <ellipse key={x} cx={x} cy="128" rx="2" ry="6" fill={ink} />
      ))}
    </>
  ),
  "web-design": (
    <>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <ellipse key={i} cx="69" cy={25 + i * 13} rx="59" ry="13" fill="none" />
      ))}
      <Globe x={187} y={128} />
      <path
        fill="none"
        d="M140 14H183Q204 14 204 36V85M21 118Q21 150 48 150H144L135 143M144 150L135 157"
      />
      <g transform="translate(40 33)">
        <rect width="140" height="98" rx="4" />
        <WindowBar />
        {[30, 66, 102].map((x) => (
          <rect key={x} x={x} y="48" width="11" height="11" rx="2" />
        ))}
      </g>
      <path
        fill="none"
        d="M75 57L79 74L93 65L86 79L103 83L86 88L92 102L77 94L71 109L68 93L52 99L61 86L46 80L63 77L57 64L70 73Z"
      />
      <path
        className="art-motion"
        fill={ink}
        stroke="white"
        d="M74 82L117 98L101 102L115 116L106 125L92 110L88 124Z"
      />
    </>
  ),
  "social-media": (
    <>
      <rect x="43" y="28" width="135" height="114" rx="7" />
      <path fill={ink} d="M43 29H178V50H43Z" />
      {[54, 66, 78].map((x) => (
        <circle key={x} cx={x} cy="39" r="4" />
      ))}
      <circle cx="111" cy="94" r="32" />
      <path d="M91 99Q111 128 131 99" />
      {[104, 118].map((x) => (
        <ellipse key={x} cx={x} cy="87" rx="3" ry="9" fill={ink} />
      ))}
      <g className="art-motion">
        {["15 76", "158 64", "122 2"].map((p) => (
          <g key={p} transform={`translate(${p})`}>
            <path d="M0 0H41V32H25L20 39L15 32H0Z" />
            <path fill={ink} d="M20 25L10 15C5 5 17 4 20 11C24 4 36 6 30 15Z" />
          </g>
        ))}
      </g>
      <rect x="65" y="144" width="117" height="22" />
      <text x="73" y="161" fontSize="17" letterSpacing="4" fill={ink}>
        ★★★★★
      </text>
    </>
  ),
  "email-marketing": (
    <>
      <g fill={ink} transform="rotate(18 110 85)">
        <ellipse cx="54" cy="148" rx="19" ry="33" />
        <ellipse cx="160" cy="21" rx="19" ry="33" />
      </g>
      <path
        fill="none"
        d="M25 116C76 117 75 3 188 13M38 159C132 166 121 54 197 53M24 137C103 138 96 33 192 30M68 154Q139 122 144 78L136 85M144 78L148 90"
      />
      <g className="art-motion">
        {["52 122", "106 72", "132 23"].map((p) => (
          <g key={p} transform={`translate(${p}) rotate(-34)`}>
            <rect width="34" height="24" />
            <path d="M0 24L17 9L34 24M0 0L17 16L34 0" />
          </g>
        ))}
      </g>
    </>
  ),
  "lead-generation": (
    <>
      <Globe x={149} y={80} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g
          key={i}
          transform={`translate(${i % 2 ? 74 : 11} ${16 + i * 23}) rotate(${i % 2 ? 5 : -5})`}
        >
          <g className={i === 3 ? "art-motion" : ""}>
            <rect width="134" height="30" rx="4" />
            {[8, 15, 22].map((x) => (
              <circle key={x} cx={x} cy="7" r="1.5" fill={ink} />
            ))}
            <rect x="32" y="12" width="45" height="11" rx="3" />
            <rect x="82" y="12" width="42" height="11" rx="3" fill={ink} />
          </g>
        </g>
      ))}
    </>
  ),
  "ads-management": (
    <>
      <g transform="translate(12 43) rotate(-11)">
        <rect width="140" height="78" rx="4" />
        <WindowBar />
        <path strokeWidth="4" d="M9 26H123M9 36H96M9 46H114" />
      </g>
      <g transform="translate(137 26) rotate(6)">
        <rect width="72" height="109" rx="4" />
        <path fill="none" d="M5 43Q20 6 35 35T67 20M5 27Q19 39 38 26T66 39" />
        <path
          strokeWidth="5"
          d="M29 98V75M37 98V54M45 98V67M53 98V60M61 98V80"
        />
      </g>
      <rect x="55" y="65" width="100" height="84" rx="5" />
      <g className="art-motion">
        <circle cx="105" cy="107" r="30" />
        <path
          fill={ink}
          d="M105 107L83 87A30 30 0 0 0 77 118ZM105 107L132 94A30 30 0 0 1 135 107Z"
        />
        <path d="M105 107L100 77M105 107L118 134M105 107L83 127" />
      </g>
      <rect x="14" y="90" width="56" height="69" rx="4" />
      <path
        fill="none"
        d="M19 127L26 110L32 145L38 119L45 141L51 111L57 133L64 105"
      />
    </>
  ),
};

export default function ServiceArt({ slug }: { slug: string }) {
  return (
    <svg
      className="service-art"
      viewBox="0 0 220 176"
      fill="white"
      stroke={ink}
      strokeWidth="1.25"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {scenes[slug as keyof typeof scenes]}
      <path
        stroke="currentColor"
        fill="currentColor"
        d="M16 49Q16 58 24 58Q16 58 16 67Q16 58 8 58Q16 58 16 49M182 6V30M170 18H194M174 10L190 26M174 26L190 10"
      />
    </svg>
  );
}
