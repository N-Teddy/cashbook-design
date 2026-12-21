const mark = `<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#174b3b" d="M2 9Q12 8 19 15V36Q12 30 2 30Z"/><path fill="#348261" d="M22 15Q29 9 38 9V30Q30 30 22 36Z"/><path fill="#e69942" d="M19 11Q10 10 9 1Q18 1 19 11"/><path fill="#174b3b" d="M21 12Q21 2 33 1Q31 10 21 12"/></svg>`;
const logo = `<span class="logo">${mark}Cashbook</span>`;
const coin = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
<circle cy="4" r="24" fill="#c37227"/><circle r="24" fill="#ffca62"/><circle r="19" fill="#f4a83f" stroke="#ffdf86" stroke-width="2"/>
<path d="M0-12V12M6-6C5-11-7-10-6-4S7-1 6 5S-6 10-7 5" fill="none" stroke="#fff1b8" stroke-width="3.4" stroke-linecap="round"/></g>`;
function stack(x, y, n) {
  return (
    `<g transform="translate(${x} ${y})">` +
    Array.from(
      { length: n },
      (_, i) =>
        `<g transform="translate(${(i % 3) * 1.7} ${-i * 8})"><path fill="#db8226" d="M-30 0V7a30 7 0 0 0 60 0V0Z"/><path fill="#ffb942" d="M-30 0V7Q-23 15 17 13V4Z"/><path stroke="#ffe894" stroke-width="4" d="M-14 5v7M-7 6v7"/><ellipse rx="30" ry="7" fill="#ffdb77"/><ellipse rx="24" ry="5" fill="#f4ac39"/></g>`,
    ).join('') +
    '</g>'
  );
}
const sprig = (
  x,
  y,
  s = 1,
  r = 0,
) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${Math.abs(s)})">
<path fill="#679b74" d="M0 0Q-8-67-21-92L-18-93Q-2-52 4 0"/>
<path fill="#88af86" d="M-17-83Q-57-101-45-138Q-9-118-17-83"/>
<path fill="#478765" d="M-10-60Q-18-98 14-111Q21-78-10-60M-3-20Q-46-17-62-51Q-21-51-3-20"/>
<path fill="#25664f" d="M-11-49Q-51-48-64-87Q-24-81-11-49M-4-29Q-4-63 35-80Q33-41-4-29"/>
<path fill="none" stroke="#b0c798" stroke-width="1.2" d="M-11-50L-47-73M-5-28L22-63M-2-18L-48-44M-19-84L-39-123"/></g>`;
const sparkle = (x, y, s = 1, c = '#eea137') =>
  `<path class="twinkle" transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0-16Q2-2 12 0Q2 2 0 16Q-2 2-12 0Q-2-2 0-16"/>`;
const orbit = `<path d="M43 177C-6 83 179 62 207 91S163 133 180 86S303 13 310 148" fill="none" stroke="#8ea892" stroke-width="1.4" stroke-dasharray="4 6"/>`;
function wallet() {
  return `${orbit}${sprig(103, 242, 0.9, -10)}${sprig(247, 239, -0.86, 28)}
  <g transform="rotate(-8 180 180)">
  <rect x="77" y="113" width="192" height="136" rx="20" fill="#0d392e"/>
  <g transform="rotate(-14 146 150)"><rect x="110" y="69" width="87" height="144" rx="5" fill="#78b98b"/><path d="M119 88q9 0 9-10h50q0 10 10 10v90h-69Z" fill="#9ad39b" stroke="#488966" stroke-width="2"/><circle cx="154" cy="127" r="25" fill="#529971"/></g>
  <g transform="rotate(24 196 136)"><rect x="155" y="54" width="88" height="145" rx="5" fill="#b4dba3"/><path d="M164 74q11 0 11-11h48q0 11 11 11v98h-70Z" fill="none" stroke="#689d72" stroke-width="2"/><circle cx="199" cy="122" r="25" fill="#61986b"/><path stroke="#61986b" stroke-width="4" d="M188 77h22"/></g>
  <rect x="135" y="104" width="123" height="90" rx="9" fill="#eda043" transform="rotate(17 196 149)"/>
  <path d="M81 124Q85 135 101 135H255Q273 135 273 154V242Q273 261 254 261H99Q77 261 77 238V133Z" fill="#174e3d"/>
  <rect x="81" y="139" width="192" height="117" rx="16" fill="url(#jade)"/>
  <rect x="90" y="147" width="175" height="101" rx="11" fill="none" stroke="#90b396" stroke-dasharray="4 4"/>
  <rect x="207" y="179" width="73" height="46" rx="19" fill="#103e30"/>
  <path d="M277 173q7 0 7 7v30q0 7-7 7h-48a22 22 0 0 1 0-44Z" fill="#559677"/>
  <circle cx="231" cy="195" r="10" fill="#2e604b"/><circle cx="231" cy="193" r="8" fill="#ffcf70"/>
  <g transform="translate(109 197) scale(.8)" fill="#bcd6a7"><path d="M0 0q10 0 16 6v19Q10 19 0 19ZM19 6Q27 0 35 0V19Q25 19 19 25Z"/></g></g>
  ${stack(258, 266, 4)}${coin(299, 254, 0.88, 15)}${coin(71, 93, 0.91, -20)}${sparkle(133, 41, 0.83)}${sparkle(275, 95, 1.25)}${sparkle(296, 77, 0.48, '#41815c')}`;
}
function village() {
  return `<path d="M40 186C-2 106 93 50 154 78S226 66 197 56S166 96 230 84S351 114 319 187" fill="none" stroke="#98af98" stroke-width="1.6" stroke-dasharray="4 6"/>
  <circle cx="249" cy="94" r="35" fill="#ffd47d"/>
  ${sprig(92, 260, 0.86, -5)}${sprig(283, 255, -0.86, 8)}
  <path fill="#f6d59d" d="M152 137H298V263H152Z"/><path fill="#eeb470" d="M272 138H298V263H272Z"/>
  <rect x="156" y="115" width="136" height="36" rx="6" fill="#b95937"/>
  <path d="M151 171h149v20H151Z" fill="#d79956"/>
  <rect x="225" y="194" width="44" height="69" rx="3" fill="#194e41"/>
  <path fill="#7ca997" d="M232 201h30v35h-30Z"/><path stroke="#b3cfb2" stroke-width="4" d="M248 203l-14 17M259 205l-23 28"/>
  <circle cx="235" cy="244" r="2" fill="#ffde8c"/>
  ${Array.from({ length: 7 }, (_, i) => `<path fill="${i % 2 ? '#fff7dc' : '#e7824f'}" d="M${157 + 19 * i} 124h19l${(i - 3) * 4 + 2} 42a11.5 11.5 0 0 1-23 0Z"/>`).join('')}
  <path fill="#fff2cd" d="M57 168l70-53 71 53v99H57Z"/><path d="M167 161L199 166V267H167Z" fill="#f0d7a4"/>
  <path fill="#2c7056" d="M72 145v-36h18v30"/>
  <path fill="#124638" d="M43 171L122 98Q127 93 133 99L216 170L205 184L127 121L52 185Z"/>
  <path stroke="#388166" fill="none" stroke-width="9" stroke-linejoin="round" d="M44 173L127 99L214 173"/>
  <circle cx="126" cy="159" r="12" fill="#71a28b" stroke="#205846" stroke-width="5"/>
  <path fill="#22634e" d="M106 267V215a20 20 0 0 1 40 0v52"/>
  <circle cx="138" cy="238" r="3" fill="#ffc668"/>
  <path fill="#4c9074" d="M68 202h25v29H68ZM158 202h25v29h-25Z"/>
  <path stroke="#fff6d7" stroke-width="2" d="M80 202v29m90 0v-29M68 216h25m65 0h25"/>
  <path d="M40 268Q18 246 45 239Q49 215 69 234Q92 228 89 251Q109 246 104 268M262 265Q251 232 277 239Q287 211 305 239Q332 241 316 265Z" fill="#47815c"/>
  ${stack(203, 266, 3)}${coin(168, 257, 0.74, -16)}${sparkle(110, 57)}${sparkle(313, 84, 0.72, '#47815c')}`;
}
function growth() {
  return `${orbit}${sprig(114, 261, 0.79, -17)}${sprig(253, 259, -0.76, 21)}
  <path d="M180 146Q165 99 202 63M176 123Q167 89 143 82" fill="none" stroke="#28664d" stroke-width="6"/>
  <path d="M180 106Q174 41 257 33Q250 101 180 106" fill="#267659"/>
  <path d="M180 106Q177 40 257 33Q209 55 180 106" fill="#55996c"/>
  <path d="M172 101Q117 113 99 54Q156 48 172 101" fill="#72ac73"/>
  <path d="M172 101Q125 114 99 54Q126 78 172 101" fill="#49865c"/>
  <path d="M185 97Q196 73 235 49M167 96L120 67" stroke="#a1c989" stroke-width="1.6" fill="none"/>
  <path d="M117 140H243V152Q264 166 264 190V243Q264 273 236 273H124Q96 273 96 243V190Q96 166 117 152Z" fill="#b6d5bd" stroke="#548b79" stroke-width="3"/>
  <rect x="105" y="164" width="150" height="100" rx="26" fill="#deebcd"/>
  ${stack(145, 246, 7)}${stack(210, 249, 5)}${coin(202, 190, 1, -12)}${coin(151, 233, 1.05, 12)}${coin(192, 238, 1.02, -12)}
  <path d="M113 184v41M116 174l7-7M241 253q10-5 10-21v-35" fill="none" stroke="white" stroke-opacity=".79" stroke-width="6" stroke-linecap="round"/>
  <rect x="106" y="126" width="148" height="24" rx="10" fill="#194c3e"/><rect x="106" y="124" width="148" height="18" rx="9" fill="#34735c"/>
  <path d="M120 129H231" stroke="#689c7c" stroke-width="3" stroke-linecap="round"/>
  ${coin(275, 251, 0.86, 15)}${sparkle(81, 113, 1.2)}${sparkle(289, 131, 0.78)}${sparkle(178, 38, 0.55, '#367757')}`;
}
const defs = `<defs>
  <linearGradient id="jade" x2=".9" y2="1"><stop stop-color="#357f64"/><stop offset="1" stop-color="#114534"/></linearGradient>
  <filter id="grain"><feTurbulence baseFrequency=".66" numOctaves="3" stitchTiles="stitch"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in2="SourceGraphic" mode="soft-light"/></filter>
  </defs>`;
function art(scene) {
  const shape = [wallet, village, growth][scene];
  return `<svg class="art" viewBox="0 0 360 310" aria-hidden="true">
  ${defs}
  <circle cx="180" cy="158" r="131" fill="${['#e1ebd9', '#f8e8c9', '#e3eddf'][scene]}"/>
  <ellipse cx="181" cy="269" rx="146" ry="11" fill="#d4deca"/>
  ${shape()}
  <g opacity=".24" filter="url(#grain)">${shape()}</g>
  <g fill="#46785e"><circle cx="58" cy="138" r="3"/><circle cx="302" cy="112" r="3.5"/></g>
  <g fill="#dc8e36"><circle cx="83" cy="46" r="3"/><circle cx="322" cy="165" r="2.5"/></g>
  ${sparkle(33, 205, 0.57)}${sparkle(321, 211, 0.62, '#367757')}</svg>`;
}
// Auth spot scenes: the onboarding vocabulary (stage, orbit, sprigs, coins, grain) at badge size.
const stitch = 'fill="none" stroke="#90b396" stroke-width="1.4" stroke-dasharray="4 4"';
const spots = {
  mail: `<rect x="50" y="82" width="100" height="68" rx="11" fill="#0d392e"/>
  <g transform="rotate(-5 100 84)"><rect x="63" y="42" width="74" height="88" rx="7" fill="#fff7dc"/>
  <g fill="#478765"><circle cx="80" cy="62" r="4.6"/><circle cx="93.5" cy="62" r="4.6"/><circle cx="107" cy="62" r="4.6"/><circle cx="120.5" cy="62" r="4.6"/></g>
  <path d="M76 78h48M76 89h32" stroke="#ecd39b" stroke-width="4.5" stroke-linecap="round"/></g>
  <path d="M50 95L100 128L150 95V139Q150 150 139 150H61Q50 150 50 139Z" fill="url(#jade)"/>
  <path d="M55 146L90 122M145 146L110 122" ${stitch}/>
  ${coin(100, 131, 0.4, -8)}${coin(156, 136, 0.46, 14)}`,
  key: `<g transform="rotate(36 84 80)">
  <rect x="100" y="75" width="72" height="16" rx="5" fill="#c37227"/><rect x="100" y="72" width="72" height="13" rx="5" fill="#f4a83f"/>
  <path fill="#db8226" d="M140 84h11v15h-11ZM156 84h11v10h-11Z"/><path stroke="#ffdf86" stroke-width="2.4" stroke-linecap="round" d="M108 76h52"/>
  <circle cx="80" cy="82" r="27" fill="#c37227"/><circle cx="80" cy="78" r="27" fill="#ffca62"/><circle cx="80" cy="78" r="20" fill="#f4a83f" stroke="#ffdf86" stroke-width="2"/>
  <circle class="stage" cx="80" cy="78" r="8.5"/></g>${sparkle(150, 70, 0.5)}`,
  lock: `<path d="M78 96V74a22 22 0 0 1 44 0v22" fill="none" stroke="#5f9778" stroke-width="12" stroke-linecap="round"/>
  <path d="M74 90V74a26 26 0 0 1 14-23" fill="none" stroke="#b0c798" stroke-width="2.4" stroke-linecap="round"/>
  <rect x="60" y="92" width="80" height="60" rx="15" fill="#0d392e"/><rect x="60" y="88" width="80" height="60" rx="15" fill="url(#jade)"/>
  <rect x="67" y="95" width="66" height="46" rx="10" ${stitch}/>
  <path fill="#ffcf70" d="M100 104a8.5 8.5 0 0 1 4.6 15.6L107 132H93l2.4-12.4A8.5 8.5 0 0 1 100 104"/>
  ${coin(154, 138, 0.44, 14)}`,
  user: `<g transform="rotate(-7 100 100)"><rect x="46" y="66" width="108" height="80" rx="13" fill="#0d392e"/><rect x="46" y="61" width="108" height="80" rx="13" fill="url(#jade)"/>
  <rect x="53" y="68" width="94" height="66" rx="8" ${stitch}/>
  <circle cx="80" cy="97" r="17" fill="#fff2cd"/><circle cx="80" cy="92" r="6.5" fill="#f4a83f"/><path fill="#f4a83f" d="M68 109a12 9 0 0 1 24 0a17 17 0 0 1-24 0"/>
  <path d="M106 89h30M106 101h20" stroke="#bcd6a7" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(106 112) scale(.5)" fill="#bcd6a7"><path d="M0 0q10 0 16 6v19Q10 19 0 19ZM19 6Q27 0 35 0V19Q25 19 19 25Z"/></g></g>
  <circle cx="146" cy="60" r="16" fill="#c37227"/><circle cx="146" cy="57" r="16" fill="#ffca62"/><circle cx="146" cy="57" r="12" fill="#f4a83f" stroke="#ffdf86" stroke-width="1.6"/>
  <path d="M140 57l4.5 5 8-9.5" fill="none" stroke="#fff1b8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  clock: `<path d="M76 134l-9 15M124 134l9 15" stroke="#174e3d" stroke-width="7" stroke-linecap="round"/>
  <circle cx="68" cy="62" r="13" fill="#db8226"/><circle cx="132" cy="62" r="13" fill="#db8226"/><circle cx="67" cy="60" r="13" fill="#ffca62"/><circle cx="131" cy="60" r="13" fill="#ffca62"/>
  <rect x="93" y="44" width="14" height="12" rx="4" fill="#174e3d"/>
  <circle cx="100" cy="102" r="45" fill="#0d392e"/><circle cx="100" cy="98" r="45" fill="url(#jade)"/><circle cx="100" cy="98" r="35" fill="#fff7dc"/>
  <path d="M100 68v6M100 122v6M70 98h6M124 98h6" stroke="#d79956" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M100 98V78M100 98l15 9" fill="none" stroke="#174e3d" stroke-width="5.5" stroke-linecap="round"/><circle cx="100" cy="98" r="4.5" fill="#e7824f"/>`,
  check: `<path d="M100 40L146 55V96Q146 136 100 154Q54 136 54 96V55Z" fill="#0d392e"/>
  <path d="M100 35L146 50V91Q146 131 100 149Q54 131 54 91V50Z" fill="url(#jade)"/>
  <path d="M100 46L136 58V91Q136 122 100 137Q64 122 64 91V58Z" ${stitch}/>
  <path d="M80 91l14 15 27-31" fill="none" stroke="#ffcf70" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  ${coin(156, 136, 0.46, 14)}${coin(48, 140, 0.36, -16)}`,
};
function spot(kind, tone = '') {
  const shape = spots[kind] ?? kind; // a kind name, or raw shapes
  return `<svg class="spot ${tone}" viewBox="0 0 200 170" aria-hidden="true">${defs}
  <circle class="stage" cx="100" cy="84" r="68"/><ellipse class="ground" cx="100" cy="152" rx="84" ry="7"/>
  <path d="M22 102C2 44 92 12 118 34S90 66 102 40S172 8 184 90" fill="none" stroke="#98af98" stroke-width="1.3" stroke-dasharray="4 6"/>
  ${sprig(42, 151, 0.42, -12)}${sprig(162, 151, -0.4, 22)}
  ${shape}<g opacity=".24" filter="url(#grain)">${shape}</g>
  <circle cx="18" cy="72" r="2.2" fill="#46785e"/><circle cx="168" cy="20" r="2.2" fill="#dc8e36"/>
  ${sparkle(36, 32, 0.6)}${sparkle(180, 50, 0.4, '#41815c')}</svg>`;
}
Object.assign(spots, {
  book: `<path d="M32 76Q70 64 98 84V154Q70 140 32 148Z" fill="#0d392e"/><path d="M102 84Q130 64 168 76V148Q130 140 102 154Z" fill="#0d392e"/>
  <path d="M32 70Q70 58 98 80V150Q70 136 32 144Z" fill="url(#jade)"/><path d="M102 80Q130 58 168 70V144Q130 136 102 150Z" fill="#174e3d"/>
  <path d="M40 64Q72 56 98 76V142Q72 126 40 134Z" fill="#fff7dc"/><path d="M102 76Q128 56 160 64V134Q128 126 102 142Z" fill="#f6e6bd"/>
  <path d="M50 80Q70 78 88 90M50 94Q70 92 88 104M50 108Q70 106 80 112" fill="none" stroke="#dcc790" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M112 90Q130 80 150 80M112 118Q126 110 138 109" fill="none" stroke="#88af86" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M112 104Q130 94 150 94" fill="none" stroke="#f4a83f" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M136 128v26l7-6 7 6v-28Z" fill="#e7824f"/>
  <path d="M100 80Q97 58 104 40" fill="none" stroke="#28664d" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M103 54Q102 22 140 16Q136 50 103 54" fill="#267659"/><path d="M103 54Q106 26 140 16Q116 30 103 54" fill="#55996c"/>
  <path d="M99 62Q74 58 68 30Q96 34 99 62" fill="#f4a83f"/><path d="M99 62Q78 54 68 30Q82 46 99 62" fill="#db8226"/>
  ${coin(44, 144, 0.5, -12)}${coin(166, 142, 0.4, 14)}${sparkle(152, 40, 0.5)}`,
  hourglass: `<rect x="64" y="142" width="72" height="12" rx="5" fill="#0d392e"/>
  <rect x="71" y="52" width="6" height="88" fill="#5f9778"/><rect x="123" y="52" width="6" height="88" fill="#5f9778"/>
  <path d="M80 54H120Q120 80 104 96Q120 112 120 138H80Q80 112 96 96Q80 80 80 54Z" fill="#f6f8ea" stroke="#88af86" stroke-width="2"/>
  <path d="M86 70H114Q110 82 100 91Q90 82 86 70Z" fill="#f4a83f"/><path d="M100 90V116" stroke="#f4a83f" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M83 136Q85 118 100 112Q115 118 117 136Z" fill="#ffca62"/><path d="M83 136Q85 124 96 116Q90 126 90 136Z" fill="#f4a83f"/>
  <rect x="64" y="42" width="72" height="12" rx="5" fill="url(#jade)"/><rect x="64" y="138" width="72" height="12" rx="5" fill="url(#jade)"/>
  <path d="M72 46h40" stroke="#689c7c" stroke-width="2.4" stroke-linecap="round"/>`,
  plane: `<path d="M24 132Q50 146 76 126" fill="none" stroke="#5f9778" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 6"/>
  <path d="M166 54L116 148L97 110Z" fill="#c9b47c"/><path d="M38 94L166 50L97 106Z" fill="#fff7dc"/><path d="M166 50L112 142L97 106Z" fill="#f0d7a4"/>
  <path d="M97 106L99 136L110 122Z" fill="#d9c58f"/><path d="M166 50L97 106" stroke="#f4a83f" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M60 92L120 72" stroke="#ecd39b" stroke-width="3" stroke-linecap="round"/>
  ${coin(60, 56, 0.4, -12)}${sparkle(146, 108, 0.5)}`,
  mailbox: `<rect x="93" y="112" width="14" height="40" fill="#d79956"/><rect x="101" y="112" width="6" height="40" fill="#b9793a"/>
  <rect x="128" y="40" width="6" height="34" rx="2" fill="#c37227"/><rect x="134" y="40" width="22" height="15" rx="3" fill="#f4a83f"/>
  <path d="M50 120V90a25 25 0 0 1 25-25h56a23 23 0 0 1 23 23v32Z" fill="#0d392e"/>
  <path d="M50 115V86a25 25 0 0 1 25-25h56a23 23 0 0 1 23 23v27Z" fill="url(#jade)"/>
  <path d="M50 115V86a25 25 0 0 1 50 0v29Z" fill="#174e3d"/><path d="M56 110V87a19 19 0 0 1 38 0v23Z" ${stitch}/>
  <g transform="rotate(-8 76 92)"><rect x="60" y="80" width="34" height="24" rx="3" fill="#fff7dc"/><path d="M60 82l17 12 17-12" fill="none" stroke="#e2c98f" stroke-width="2.2"/><circle cx="77" cy="97" r="3.4" fill="#e7824f"/></g>
  <path d="M110 80h32M110 92h22" stroke="#689c7c" stroke-width="4" stroke-linecap="round"/>`,
  pad: `<rect x="60" y="40" width="80" height="114" rx="17" fill="#0d392e"/><rect x="60" y="35" width="80" height="114" rx="17" fill="url(#jade)"/>
  <rect x="67" y="42" width="66" height="100" rx="11" ${stitch}/>
  <rect x="74" y="50" width="52" height="19" rx="9.5" fill="#fff7dc"/>
  <g fill="#174e3d"><circle cx="86" cy="59.5" r="3.2"/><circle cx="95.5" cy="59.5" r="3.2"/></g><g fill="none" stroke="#88af86" stroke-width="1.6"><circle cx="105" cy="59.5" r="2.6"/><circle cx="114.5" cy="59.5" r="2.6"/></g>
  <g fill="#bcd6a7">${[0, 1, 2].map((r) => [0, 1, 2].map((c) => (r === 1 && c === 1 ? '' : `<circle cx="${84 + 16 * c}" cy="${83 + 16 * r}" r="5.6"/>`)).join('')).join('')}<circle cx="100" cy="131" r="5.6"/></g>
  <circle cx="100" cy="101" r="7.5" fill="#c37227"/><circle cx="100" cy="99" r="7.5" fill="#ffcf70"/>`,
  unlocked: `<path d="M78 98V62a22 22 0 0 1 44 0v8" fill="none" stroke="#5f9778" stroke-width="12" stroke-linecap="round"/>
  <path d="M74 80V62a26 26 0 0 1 14-23" fill="none" stroke="#b0c798" stroke-width="2.4" stroke-linecap="round"/>
  <rect x="60" y="92" width="80" height="60" rx="15" fill="#c37227"/><rect x="60" y="88" width="80" height="60" rx="15" fill="#ffca62"/>
  <rect x="67" y="95" width="66" height="46" rx="10" fill="#f4a83f" stroke="#ffdf86" stroke-width="2"/>
  <path fill="#174e3d" d="M100 104a8.5 8.5 0 0 1 4.6 15.6L107 132H93l2.4-12.4A8.5 8.5 0 0 1 100 104"/>${sparkle(140, 56, 0.5)}`,
  safe: `<rect x="62" y="144" width="16" height="10" rx="3" fill="#0d392e"/><rect x="122" y="144" width="16" height="10" rx="3" fill="#0d392e"/>
  <rect x="50" y="50" width="100" height="98" rx="15" fill="#0d392e"/><rect x="50" y="45" width="100" height="98" rx="15" fill="url(#jade)"/>
  <rect x="59" y="54" width="82" height="80" rx="10" fill="#174e3d"/><rect x="59" y="54" width="82" height="80" rx="10" ${stitch}/>
  <rect x="54" y="64" width="6" height="12" rx="2" fill="#5f9778"/><rect x="54" y="112" width="6" height="12" rx="2" fill="#5f9778"/>
  <circle cx="92" cy="97" r="20" fill="#c37227"/><circle cx="92" cy="94" r="20" fill="#ffca62"/><circle cx="92" cy="94" r="14" fill="#f4a83f" stroke="#ffdf86" stroke-width="2"/>
  <path d="M92 94V83" stroke="#fff1b8" stroke-width="3.4" stroke-linecap="round"/><circle cx="92" cy="94" r="3.4" fill="#fff1b8"/>
  <path d="M92 70v3M92 115v3M68 94h3M113 94h3" stroke="#bcd6a7" stroke-width="2.4" stroke-linecap="round"/>
  <rect x="123" y="80" width="8" height="28" rx="4" fill="#bcd6a7"/>${coin(158, 138, 0.42, 14)}`,
  devices: `<rect x="62" y="50" width="100" height="70" rx="9" fill="url(#jade)"/><rect x="69" y="57" width="86" height="54" rx="4" fill="#fff7dc"/>
  <path d="M50 120H174L165 134H59Z" fill="#174e3d"/><path d="M50 120H174L172 124H52Z" fill="#0d392e"/><path d="M100 128h24" stroke="#5f9778" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M80 70h24M80 80h14" stroke="#e2c98f" stroke-width="4" stroke-linecap="round"/>
  <circle cx="128" cy="86" r="14" fill="#c37227"/><circle cx="128" cy="84" r="14" fill="#f4a83f" stroke="#ffdf86" stroke-width="2"/>
  <path d="M121 84h13m-5-5 5 5-5 5" fill="none" stroke="#fff1b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="36" y="80" width="44" height="74" rx="10" fill="#0d392e"/><rect x="36" y="76" width="44" height="74" rx="10" fill="#2c7056"/><rect x="41" y="83" width="34" height="58" rx="5" fill="#fff2cd"/>
  <path d="M48 93h14" stroke="#e2c98f" stroke-width="3.6" stroke-linecap="round"/>
  <circle cx="58" cy="118" r="10" fill="#f4a83f" stroke="#ffdf86" stroke-width="1.6"/><path d="M53 118h9m-3.5-3.5 3.5 3.5-3.5 3.5" fill="none" stroke="#fff1b8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
});
// Accounts: empty states and outcomes.
Object.assign(spots, {
  jar: `<path d="M68 70Q68 60 78 60H122Q132 60 132 70V134Q132 152 114 152H86Q68 152 68 134Z" fill="#deebcd" stroke="#548b79" stroke-width="2.6"/>
  <rect x="64" y="52" width="72" height="13" rx="6" fill="#b6d5bd" stroke="#548b79" stroke-width="2.6"/>
  <g transform="translate(103 143) scale(.6)">${stack(0, 0, 3)}</g>${coin(84, 132, 0.36, -14)}
  <path d="M77 80v38" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="5" stroke-linecap="round"/>
  ${coin(100, 26, 0.5, -10)}<path d="M88 42v6M100 45v7M112 42v6" stroke="#f4a83f" stroke-width="2.4" stroke-linecap="round"/>`,
  lens: `<g transform="rotate(-6 92 96)"><rect x="42" y="62" width="92" height="66" rx="11" fill="#0d392e"/><rect x="42" y="57" width="92" height="66" rx="11" fill="#fff7dc"/>
  <path d="M56 76h40M56 90h30M56 104h22" stroke="#ecd39b" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M132 120l22 24" stroke="#0d392e" stroke-width="13" stroke-linecap="round"/><path d="M132 117l22 24" stroke="#c37227" stroke-width="11" stroke-linecap="round"/><path d="M135 120l15 16" stroke="#f4a83f" stroke-width="4" stroke-linecap="round"/>
  <circle cx="116" cy="98" r="30" fill="#0d392e"/><circle cx="116" cy="94" r="30" fill="url(#jade)"/><circle cx="116" cy="94" r="21" fill="#dff0d6"/>
  <path d="M103 88a14 14 0 0 1 12-9" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M106 99h20" stroke="#88af86" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="1 8.5"/>`,
  slip: `<g transform="rotate(-5 96 96)"><path d="M58 50H126V154l-8.5-7-8.5 7-8.5-7-8.5 7-8.5-7-8.5 7-8.5-7-8.5 7Z" fill="#0d392e"/>
  <path d="M58 44H126V148l-8.5-7-8.5 7-8.5-7-8.5 7-8.5-7-8.5 7-8.5-7-8.5 7Z" fill="#fff7dc"/>
  <rect x="68" y="56" width="26" height="9" rx="4.5" fill="#478765"/>
  <path d="M68 80h48M68 94h48M68 108h30" stroke="#ecd39b" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="1 9"/><path d="M68 124h48" ${stitch}/></g>
  <g transform="rotate(34 142 96)"><rect x="135" y="50" width="14" height="70" rx="3" fill="#f4a83f"/><rect x="143" y="52" width="6" height="68" fill="#db8226"/>
  <path d="M135 120h14l-7 15Z" fill="#fff2cd"/><path d="M139.4 129.5h5.2L142 135Z" fill="#174e3d"/><rect x="135" y="44" width="14" height="11" rx="3" fill="#e7824f"/></g>${coin(48, 142, 0.4, -14)}`,
  crate: `<g transform="rotate(-7 84 60)"><rect x="66" y="40" width="54" height="46" rx="5" fill="#f6e6bd"/><path d="M75 52h32M75 63h20" stroke="#dcc790" stroke-width="4" stroke-linecap="round"/></g>
  <rect x="58" y="84" width="84" height="68" rx="9" fill="#0d392e"/><rect x="58" y="80" width="84" height="68" rx="9" fill="url(#jade)"/>
  <rect x="65" y="94" width="70" height="47" rx="5" ${stitch}/>
  <rect x="50" y="70" width="100" height="20" rx="7" fill="#0d392e"/><rect x="50" y="66" width="100" height="20" rx="7" fill="#2c7056"/>
  <path d="M60 73h50" stroke="#689c7c" stroke-width="3" stroke-linecap="round"/>
  <rect x="82" y="106" width="36" height="16" rx="5" fill="#fff7dc"/><path d="M90 114h20" stroke="#d79956" stroke-width="3.4" stroke-linecap="round"/>${coin(158, 140, 0.42, 14)}`,
  swap: `<path d="M62 68Q100 30 140 60" fill="none" stroke="#2c7056" stroke-width="6" stroke-linecap="round"/><path d="M127 50l14 11-17 5" fill="none" stroke="#2c7056" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M138 130Q100 164 60 136" fill="none" stroke="#e7824f" stroke-width="6" stroke-linecap="round"/><path d="M73 147l-14-11 17-5" fill="none" stroke="#e7824f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  ${coin(64, 100, 0.86, -12)}
  <g transform="translate(136 98)"><rect x="-28" y="-18" width="56" height="44" rx="10" fill="#0d392e"/><rect x="-28" y="-22" width="56" height="44" rx="10" fill="url(#jade)"/>
  <rect x="-22" y="-16" width="44" height="32" rx="6" ${stitch}/><path d="M31-8H16a8 8 0 0 0 0 16h15Z" fill="#559677"/><circle cx="17" cy="0" r="3.8" fill="#ffcf70"/></g>`,
  scale: `<rect x="70" y="142" width="60" height="11" rx="5" fill="#0d392e"/><rect x="95" y="54" width="10" height="90" rx="3" fill="#2c7056"/><rect x="100" y="54" width="5" height="90" fill="#174e3d"/>
  <rect x="42" y="54" width="116" height="9" rx="4.5" fill="url(#jade)"/><circle cx="100" cy="53" r="10" fill="#c37227"/><circle cx="100" cy="50" r="10" fill="#ffca62"/><circle cx="100" cy="50" r="4" fill="#f4a83f"/>
  <path d="M50 62L36 104M50 62L64 104M150 62L136 104M150 62L164 104" fill="none" stroke="#88af86" stroke-width="2"/>
  ${coin(50, 93, 0.42, -10)}${coin(150, 93, 0.42, 10)}
  <path d="M30 104H70a20 15 0 0 1-40 0ZM130 104H170a20 15 0 0 1-40 0Z" fill="#fff2cd"/><path d="M30 104H70M130 104H170" stroke="#d79956" stroke-width="3.4" stroke-linecap="round"/>`,
  abacus: `<rect x="48" y="52" width="104" height="100" rx="13" fill="#0d392e"/><rect x="48" y="47" width="104" height="100" rx="13" fill="url(#jade)"/>
  <rect x="59" y="58" width="82" height="78" rx="6" fill="#fff7dc"/><path d="M59 77h82M59 97h82M59 117h82" stroke="#d79956" stroke-width="2.4"/>
  <g fill="#c37227"><circle cx="70" cy="79" r="7.5"/><circle cx="85" cy="79" r="7.5"/><circle cx="100" cy="79" r="7.5"/><circle cx="115" cy="99" r="7.5"/><circle cx="130" cy="99" r="7.5"/><circle cx="70" cy="119" r="7.5"/></g>
  <g fill="#f4a83f"><circle cx="70" cy="77" r="7.5"/><circle cx="85" cy="77" r="7.5"/><circle cx="100" cy="77" r="7.5"/><circle cx="115" cy="97" r="7.5"/><circle cx="130" cy="97" r="7.5"/><circle cx="70" cy="117" r="7.5"/></g>
  <g fill="#478765"><circle cx="130" cy="77" r="7.5"/><circle cx="70" cy="97" r="7.5"/><circle cx="85" cy="97" r="7.5"/><circle cx="100" cy="117" r="7.5"/><circle cx="115" cy="117" r="7.5"/><circle cx="130" cy="117" r="7.5"/></g>${sparkle(160, 46, 0.5)}`,
});
// Profile avatars: a house for personal profiles, a market stall for business ones.
const faces = {
  home: `<ellipse class="ground" cx="50" cy="82" rx="36" ry="4.5"/><rect x="60" y="26" width="9" height="16" fill="#2c7056"/>
  <path d="M26 52L50 31L74 52V81H26Z" fill="#fff2cd"/><path d="M62 42L74 52V81H62Z" fill="#f0d7a4"/>
  <path d="M19 55L50 28L81 55" fill="none" stroke="#174e3d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M22 54L50 30L78 54" fill="none" stroke="#388166" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="50" cy="50" r="5" fill="#71a28b" stroke="#205846" stroke-width="2.2"/>
  <path d="M43 81V68a7 7 0 0 1 14 0v13Z" fill="#22634e"/><circle cx="53.5" cy="73" r="1.4" fill="#ffc668"/>`,
  shop: `<ellipse class="ground" cx="50" cy="83" rx="36" ry="4.5"/><rect x="26" y="46" width="48" height="36" fill="#f6d59d"/><rect x="64" y="46" width="10" height="36" fill="#eeb470"/>
  <rect x="24" y="58" width="52" height="6" fill="#d79956"/><rect x="31" y="67" width="15" height="10" fill="#7ca997"/><path d="M33 75l8-7" stroke="#b3cfb2" stroke-width="2"/>
  <rect x="53" y="66" width="13" height="16" rx="2" fill="#194e41"/><circle cx="56" cy="75" r="1.2" fill="#ffde8c"/>
  <rect x="23" y="29" width="54" height="11" rx="3.5" fill="#b95937"/>
  ${[0, 1, 2, 3].map((i) => `<path fill="${i % 2 ? '#e7824f' : '#fff7dc'}" d="M${24 + 13 * i} 38h13v9a6.5 6.5 0 0 1-13 0Z"/>`).join('')}
  ${coin(76, 80, 0.26, 12)}`,
};
faces.family = `<ellipse class="ground" cx="50" cy="84" rx="36" ry="4.5"/>
  <path d="M20 84Q20 60 37 60Q54 60 54 84Z" fill="#2c7056"/><circle cx="37" cy="46" r="10.5" fill="#fff2cd"/>
  <path d="M46 84Q46 58 63 58Q80 58 80 84Z" fill="#e7824f"/><circle cx="63" cy="43" r="11" fill="#fff2cd"/>
  <path d="M39 84Q39 71 50 71Q61 71 61 84Z" fill="#f4a83f"/><circle cx="50" cy="63" r="7.5" fill="#fff7dc" stroke="#f0d7a4" stroke-width="1.2"/>`;
const face = (kind) =>
  `<svg class="face ${{ shop: 'sun', family: 'mist' }[kind] || ''}" viewBox="0 0 100 100" aria-hidden="true">${defs}<circle class="stage" cx="50" cy="50" r="48"/>${faces[kind]}<g opacity=".24" filter="url(#grain)">${faces[kind]}</g></svg>`;
// Form screens: a scene peeking from the top-right corner, so it costs no layout height.
const corners = {
  sun: `<circle cx="152" cy="76" r="25" fill="#ffd47d"/>${sprig(208, 132, 0.6, -60)}${coin(112, 122, 0.5, -14)}`,
  pill: `${sprig(210, 150, 0.56, -52)}<g transform="rotate(-9 142 80)"><rect x="92" y="66" width="100" height="38" rx="19" fill="#0d392e"/><rect x="92" y="61" width="100" height="38" rx="19" fill="url(#jade)"/>
  <rect x="98" y="67" width="88" height="26" rx="13" ${stitch}/><g fill="#ffcf70"><circle cx="116" cy="80" r="5.5"/><circle cx="133" cy="80" r="5.5"/><circle cx="150" cy="80" r="5.5"/><circle cx="167" cy="80" r="5.5"/></g></g>`,
};
function corner(kind = 'sun') {
  const shape = corners[kind];
  return `<svg class="corner ${kind}" viewBox="0 0 200 180" aria-hidden="true">${defs}
  <circle class="stage" cx="146" cy="60" r="86"/>
  <path d="M4 80C24 22 92 12 118 46S84 88 96 56S150 18 198 30" fill="none" stroke="#98af98" stroke-width="1.3" stroke-dasharray="4 6"/>
  ${shape}<g opacity=".24" filter="url(#grain)">${shape}</g>
  <circle cx="60" cy="44" r="2.4" fill="#dc8e36"/><circle cx="84" cy="112" r="2.2" fill="#46785e"/>
  ${sparkle(92, 78, 0.55)}${sparkle(138, 150, 0.36, '#41815c')}</svg>`;
}
// Account type icons, drawn in the same flat style as the scenes above.
const acctArt = {
  cash: `<g transform="rotate(-12 48 44)"><rect x="12" y="24" width="68" height="40" rx="5" fill="#3f8a67"/></g>
  <g transform="rotate(3 48 52)"><rect x="10" y="35" width="72" height="42" rx="5" fill="#0d392e"/><rect x="10" y="32" width="72" height="42" rx="5" fill="#b4dba3"/>
  <rect x="16" y="38" width="60" height="30" rx="3" fill="none" stroke="#689d72" stroke-width="2"/><circle cx="46" cy="53" r="9.5" fill="#61986b"/>
  <path d="M22 53h6M64 53h6" stroke="#689d72" stroke-width="3" stroke-linecap="round"/></g>${coin(78, 72, 0.5, 12)}${coin(60, 83, 0.38, -10)}`,
  mobile: `<g transform="rotate(8 50 50)"><rect x="29" y="11" width="42" height="82" rx="10" fill="#0d392e"/><rect x="29" y="8" width="42" height="82" rx="10" fill="url(#jade)"/>
  <rect x="34" y="15" width="32" height="66" rx="5" fill="#dff0d6"/><rect x="44" y="10.5" width="12" height="2.6" rx="1.3" fill="#0d392e"/>
  <circle cx="50" cy="45" r="12" fill="#c37227"/><circle cx="50" cy="43" r="12" fill="#ffca62"/><circle cx="50" cy="43" r="8.6" fill="#f4a83f"/>
  <path d="M45.5 43l3.2 3.4 6-7" fill="none" stroke="#fff1b8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M40 65h20M43 72h14" stroke="#9cc9a4" stroke-width="2.6" stroke-linecap="round"/></g>`,
  bank: `<rect x="8" y="84" width="84" height="7" rx="2.5" fill="#0d392e"/><rect x="13" y="77" width="74" height="8" rx="2" fill="#174e3d"/>
  ${[19, 36.3, 53.6, 70.9].map((x) => `<rect x="${x}" y="46" width="10" height="31" fill="#fff2cd"/><rect x="${x + 6}" y="46" width="4" height="31" fill="#f0d7a4"/>`).join('')}
  <rect x="14" y="39" width="72" height="8" rx="2" fill="#174e3d"/><path d="M10 40L50 13L90 40Z" fill="url(#jade)"/>
  <path d="M23 36L50 18.5L77 36Z" fill="none" stroke="#90b396" stroke-width="1.3" stroke-dasharray="3 3"/><circle cx="50" cy="30" r="5" fill="#ffcf70"/>`,
  wallet: `<g transform="rotate(-10 44 30)"><rect x="24" y="16" width="44" height="30" rx="4" fill="#9ad39b" stroke="#488966" stroke-width="1.6"/></g>
  <g transform="rotate(8 56 30)"><rect x="36" y="18" width="42" height="30" rx="4" fill="#eda043"/></g>
  <rect x="9" y="37" width="78" height="52" rx="11" fill="#0d392e"/><rect x="9" y="33" width="78" height="52" rx="11" fill="url(#jade)"/>
  <rect x="15" y="39" width="66" height="40" rx="7" ${stitch}/>
  <path d="M92 49H74a10 10 0 0 0 0 20h18Z" fill="#559677"/><circle cx="75" cy="59" r="4.6" fill="#ffcf70"/>`,
  grow: `<rect x="29" y="72" width="10" height="15" rx="3.5" fill="#5f9778"/><rect x="58" y="72" width="10" height="15" rx="3.5" fill="#5f9778"/>
  <path d="M19 56q-9-1-7-10" fill="none" stroke="#6fa987" stroke-width="3.4" stroke-linecap="round"/>
  <ellipse cx="49" cy="58" rx="31" ry="24" fill="#a5d0ab"/><path d="M20 66a31 22 0 0 0 58 0a31 24 0 0 1-58 0" fill="#8fc19a"/>
  <path d="M33 39L28 24L46 34Z" fill="#6fa987"/>
  <ellipse cx="80" cy="58" rx="8" ry="10" fill="#6fa987"/><circle cx="80" cy="55" r="1.5" fill="#174e3d"/><circle cx="80" cy="61" r="1.5" fill="#174e3d"/>
  <circle cx="64" cy="49" r="2.6" fill="#174e3d"/><path d="M42 37h16" stroke="#2c7056" stroke-width="3.6" stroke-linecap="round"/>${coin(50, 20, 0.44, -8)}`,
  card: `<g transform="rotate(8 54 44)"><rect x="20" y="20" width="68" height="44" rx="8" fill="#b4dba3"/></g>
  <g transform="rotate(-8 48 56)"><rect x="10" y="37" width="72" height="46" rx="8" fill="#0d392e"/><rect x="10" y="33" width="72" height="46" rx="8" fill="url(#jade)"/>
  <rect x="19" y="43" width="15" height="12" rx="3" fill="#ffcf70"/><path d="M19 49h15M26.5 43v12" stroke="#db8226" stroke-width="1.2"/>
  <path d="M19 67h22" stroke="#bcd6a7" stroke-width="4" stroke-linecap="round"/>
  <circle cx="62" cy="66" r="7.5" fill="#f4a83f"/><circle cx="71" cy="66" r="7.5" fill="#e7824f" opacity=".92"/></g>`,
  bag: `<rect x="10" y="84" width="80" height="6" rx="3" fill="#0d392e"/>
  <rect x="16" y="60" width="16" height="25" rx="3" fill="#88af86"/><rect x="38" y="46" width="16" height="39" rx="3" fill="#478765"/><rect x="60" y="32" width="16" height="53" rx="3" fill="url(#jade)"/>
  <path d="M14 50L36 32L50 40L80 16M66 14h16v16" fill="none" stroke="#c37227" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M14 48L36 30L50 38L80 14M66 12h16v16" fill="none" stroke="#f4a83f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${coin(84, 76, 0.34, 12)}`,
};
const accountArt = (ico) =>
  `<svg class="accountArt" viewBox="0 0 100 100" aria-hidden="true">${defs}${acctArt[ico]}<g opacity=".24" filter="url(#grain)">${acctArt[ico]}</g></svg>`;
// Fund type pictures, in the same flat style as the account ones.
const fundShapes = {
  wallet: `<path d="M30 39Q50 15 70 39" fill="none" stroke="#c37227" stroke-width="7" stroke-linecap="round"/><path d="M30 36Q50 12 70 36" fill="none" stroke="#f4a83f" stroke-width="7" stroke-linecap="round"/>
  <circle cx="50" cy="23" r="6.5" fill="#ffca62"/>
  <path d="M22 50Q22 37 36 37H64Q78 37 78 50L84 76Q86 92 70 92H30Q14 92 16 76Z" fill="#0d392e"/><path d="M22 46Q22 33 36 33H64Q78 33 78 46L84 72Q86 88 70 88H30Q14 88 16 72Z" fill="url(#jade)"/>
  <path d="M27 49Q50 41 73 49" ${stitch}/>${coin(50, 68, 0.44, -8)}`,
  shield: `<path d="M50 15L82 26V53Q82 79 50 93Q18 79 18 53V26Z" fill="#0d392e"/><path d="M50 11L82 22V49Q82 75 50 89Q18 75 18 49V22Z" fill="url(#jade)"/>
  <path d="M50 20L74 28V49Q74 69 50 80Q26 69 26 49V28Z" ${stitch}/>
  <path fill="#ffcf70" d="M50 37a8.5 8.5 0 0 1 4.6 15.6L57 66H43l2.4-13.4A8.5 8.5 0 0 1 50 37"/>`,
  folder: `<path d="M12 30Q12 22 20 22H38L46 30H80Q88 30 88 38V80Q88 88 80 88H20Q12 88 12 80Z" fill="#c37227"/>
  <g transform="rotate(-5 48 46)"><rect x="21" y="27" width="56" height="42" rx="4" fill="#fff7dc"/><path d="M29 38h38M29 48h24" stroke="#ecd39b" stroke-width="4" stroke-linecap="round"/></g>
  <rect x="12" y="44" width="76" height="44" rx="9" fill="#f4a83f"/><rect x="12" y="44" width="76" height="40" rx="9" fill="#ffca62"/>
  <rect x="23" y="59" width="28" height="9" rx="4.5" fill="#fff1b8"/><path d="M64 72l6 6 10-12" fill="none" stroke="#c37227" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  plane: `<path d="M38 28V20Q38 13 45 13H55Q62 13 62 20V28" fill="none" stroke="#c37227" stroke-width="6"/>
  <circle cx="31" cy="89" r="4.5" fill="#0d392e"/><circle cx="69" cy="89" r="4.5" fill="#0d392e"/>
  <rect x="16" y="31" width="68" height="56" rx="11" fill="#0d392e"/><rect x="16" y="27" width="68" height="56" rx="11" fill="url(#jade)"/>
  <path d="M32 27V83M68 27V83" stroke="#174e3d" stroke-width="6"/>
  <circle cx="50" cy="55" r="13" fill="#c37227"/><circle cx="50" cy="53" r="13" fill="#ffca62"/><circle cx="50" cy="53" r="9.4" fill="#f4a83f"/>
  <path d="M44.5 53h10m-4-4 4 4-4 4" fill="none" stroke="#fff1b8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  bag: `<path d="M38 31V24Q38 17 45 17H55Q62 17 62 24V31" fill="none" stroke="#174e3d" stroke-width="6"/>
  <rect x="12" y="34" width="76" height="52" rx="10" fill="#c37227"/><rect x="12" y="30" width="76" height="52" rx="10" fill="#f4a83f"/>
  <path d="M12 51Q50 66 88 51V40Q88 30 78 30H22Q12 30 12 40Z" fill="#ffca62"/>
  <rect x="43" y="50" width="14" height="13" rx="3.5" fill="#174e3d"/><rect x="47" y="54" width="6" height="4.5" rx="2" fill="#ffdf86"/>`,
  star: `<circle cx="50" cy="54" r="37" fill="#0d392e"/><circle cx="50" cy="50" r="37" fill="url(#jade)"/><circle cx="50" cy="50" r="30" ${stitch}/>
  <path d="M50 29L55 42.1L69 42.8L58.1 51.6L61.8 65.2L50 57.5L38.2 65.2L41.9 51.6L31 42.8L45 42.1Z" fill="#ffca62" stroke="#ffca62" stroke-width="3" stroke-linejoin="round"/>`,
};
const fundPic = (ico) =>
  `<svg class="accountArt" viewBox="0 0 100 100" aria-hidden="true">${defs}${fundShapes[ico]}<g opacity=".24" filter="url(#grain)">${fundShapes[ico]}</g></svg>`;
Object.assign(spots, {
  envelopes: `<g transform="rotate(-12 66 104)"><rect x="36" y="82" width="62" height="44" rx="6" fill="#fff7dc"/><path d="M36 86l31 22 31-22" fill="none" stroke="#e2c98f" stroke-width="2.4"/></g>
  <g transform="rotate(12 134 104)"><rect x="102" y="82" width="62" height="44" rx="6" fill="#f4a83f"/><path d="M102 86l31 22 31-22" fill="none" stroke="#ffdf86" stroke-width="2.4"/></g>
  <rect x="60" y="96" width="80" height="58" rx="10" fill="#0d392e"/><rect x="60" y="92" width="80" height="58" rx="10" fill="url(#jade)"/>
  <path d="M62 98l38 27 38-27" ${stitch}/>
  ${coin(100, 58, 0.62, -10)}<path d="M84 78v6M100 82v7M116 78v6" stroke="#f4a83f" stroke-width="2.4" stroke-linecap="round"/>`,
  sprout: `<path d="M100 98Q97 76 100 58" fill="none" stroke="#28664d" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M100 74Q104 44 136 40Q132 72 100 74" fill="#267659"/><path d="M100 74Q108 50 136 40Q114 54 100 74" fill="#55996c"/>
  <path d="M100 86Q76 84 68 56Q96 58 100 86" fill="#72ac73"/><path d="M100 86Q80 78 68 56Q82 72 100 86" fill="#49865c"/>
  <path d="M72 108H128L121 148Q120 153 115 153H85Q80 153 79 148Z" fill="#b95937"/><path d="M110 108H128L121 148Q120 153 115 153H108Z" fill="#a04a2c"/>
  <rect x="64" y="96" width="72" height="15" rx="6" fill="#e7824f"/><path d="M72 103h36" stroke="#f6b08a" stroke-width="3" stroke-linecap="round"/>
  ${coin(144, 142, 0.4, 14)}${sparkle(150, 66, 0.5)}`,
});
// Shared funds and People.
Object.assign(spots, {
  pot: `${coin(62, 66, 0.42, -18)}${coin(100, 44, 0.52, 0)}${coin(138, 66, 0.42, 18)}
  <path d="M70 86q4 6 10 9M130 86q-4 6-10 9M100 72v12" fill="none" stroke="#f4a83f" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2 5"/>
  <path d="M46 104H154Q154 156 100 156Q46 156 46 104Z" fill="#0d392e"/><path d="M46 100H154Q154 152 100 152Q46 152 46 100Z" fill="url(#jade)"/>
  <rect x="40" y="92" width="120" height="15" rx="7.5" fill="#2c7056"/><path d="M52 99h60" stroke="#689c7c" stroke-width="3" stroke-linecap="round"/>
  <path d="M62 116Q100 132 138 116" ${stitch}/>`,
  gift: `<rect x="58" y="94" width="84" height="60" rx="9" fill="#0d392e"/><rect x="58" y="90" width="84" height="60" rx="9" fill="url(#jade)"/>
  <rect x="50" y="74" width="100" height="22" rx="7" fill="#2c7056"/><path d="M60 81h26" stroke="#689c7c" stroke-width="3" stroke-linecap="round"/>
  <rect x="92" y="74" width="16" height="76" fill="#f4a83f"/><rect x="101" y="74" width="7" height="76" fill="#db8226"/>
  <path d="M100 74Q76 38 60 56Q58 74 100 74" fill="#ffca62"/><path d="M100 74Q124 38 140 56Q142 74 100 74" fill="#f4a83f"/>
  <circle cx="100" cy="74" r="7.5" fill="#c37227"/><circle cx="100" cy="72.500" r="7.500" fill="#ffca62"/>${coin(154, 140, 0.42, 14)}${coin(46, 142, 0.34, -14)}`,
});
// Categories and Tags.
Object.assign(spots, {
  label: `<path d="M129 86Q152 70 147 50Q140 34 125 43" fill="none" stroke="#c37227" stroke-width="3" stroke-linecap="round"/>
  <g transform="rotate(-18 100 96)"><path d="M52 75H126L156 101L126 127H52Q42 127 42 117V85Q42 75 52 75Z" fill="#0d392e"/>
  <path d="M52 70H126L156 96L126 122H52Q42 122 42 112V80Q42 70 52 70Z" fill="url(#jade)"/>
  <path d="M55 78H123L144 96L123 114H55Q50 114 50 109V83Q50 78 55 78Z" ${stitch}/>
  <circle class="stage" cx="130" cy="96" r="7"/><path d="M62 90h40M62 103h26" stroke="#bcd6a7" stroke-width="5" stroke-linecap="round"/></g>
  ${coin(58, 140, 0.42, -12)}${sparkle(158, 112, 0.5)}`,
  calendar: `<rect x="52" y="54" width="96" height="98" rx="13" fill="#0d392e"/><rect x="52" y="49" width="96" height="98" rx="13" fill="#fff7dc"/>
  <path d="M52 62Q52 49 65 49H135Q148 49 148 62V78H52Z" fill="url(#jade)"/>
  <rect x="72" y="40" width="8" height="20" rx="4" fill="#f4a83f"/><rect x="120" y="40" width="8" height="20" rx="4" fill="#f4a83f"/>
  <g fill="#ecd39b">${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<circle cx="${68 + 21.5 * c}" cy="${94 + 18 * r}" r="5"/>`).join('')).join('')}</g>
  <circle cx="111" cy="112" r="9" fill="none" stroke="#e7824f" stroke-width="3"/>${coin(158, 138, 0.4, 14)}`,
});
// Places and Collections.
Object.assign(spots, {
  pin: `<path d="M40 122L80 110L120 122L160 110V146L120 158L80 146L40 158Z" fill="#fff7dc"/><path d="M80 110V146M120 122V158" stroke="#ecd39b" stroke-width="2"/>
  <path d="M52 142Q76 126 98 138T150 126" ${stitch}/>
  <path d="M100 42a30 30 0 0 1 30 30c0 22-30 56-30 56s-30-34-30-56a30 30 0 0 1 30-30Z" fill="#0d392e"/>
  <path d="M100 37a30 30 0 0 1 30 30c0 22-30 56-30 56s-30-34-30-56a30 30 0 0 1 30-30Z" fill="url(#jade)"/>
  <circle cx="100" cy="67" r="13" fill="#c37227"/><circle cx="100" cy="65" r="13" fill="#ffca62"/><circle cx="100" cy="65" r="7.500" fill="#f4a83f"/>${coin(154, 98, 0.36, 12)}${sparkle(50, 92, 0.5)}`,
  album: `<path d="M44 70Q44 60 54 60H84L94 70H146Q156 70 156 80V142Q156 152 146 152H54Q44 152 44 142Z" fill="#c37227"/>
  <g transform="rotate(-8 80 84)"><rect x="56" y="54" width="48" height="42" rx="4" fill="#fff7dc"/><rect x="61" y="59" width="38" height="25" rx="2" fill="#9ad39b"/><circle cx="90" cy="67" r="4.500" fill="#ffca62"/><path d="M61 84l12-12 10 9 7-6 9 9Z" fill="#478765"/></g>
  <g transform="rotate(7 122 84)"><rect x="98" y="56" width="48" height="42" rx="4" fill="#fff7dc"/><rect x="103" y="61" width="38" height="25" rx="2" fill="#f6b08a"/><circle cx="114" cy="70" r="5" fill="#fff2cd"/></g>
  <rect x="44" y="94" width="112" height="58" rx="11" fill="#f4a83f"/><rect x="44" y="90" width="112" height="57" rx="11" fill="#ffca62"/>
  <rect x="58" y="112" width="38" height="10" rx="5" fill="#fff1b8"/>${coin(160, 140, 0.4, 14)}`,
});
// Help.
const bust = (x, coat, shade, skin, hair) => `<path d="M${x - 27} 152Q${x - 27} 108 ${x} 108T${x + 27} 152Z" fill="${coat}"/><path d="M${x + 6} 109Q${x + 27} 112 ${x + 27} 152H${x + 10}Z" fill="${shade}"/>
  <circle cx="${x}" cy="86" r="18" fill="${skin}"/><path d="M${x - 19} 86Q${x - 21} 64 ${x} 64T${x + 19} 86Q${x + 10} 76 ${x} 77T${x - 19} 86" fill="${hair}"/>`;
Object.assign(spots, {
  loan: `${bust(56, 'url(#jade)', '#0d392e', '#b9744a', '#3b2418')}${bust(144, '#f4a83f', '#db8226', '#8a5233', '#251710')}
  <path d="M74 58Q100 30 126 58" fill="none" stroke="#e7824f" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"/>
  <path d="M119 57l8 2 1-9" fill="none" stroke="#e7824f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${coin(100, 112, 0.62, -8)}`,
  target: `<circle cx="94" cy="102" r="50" fill="#0d392e"/><circle cx="94" cy="98" r="50" fill="url(#jade)"/><circle cx="94" cy="98" r="42" ${stitch}/>
  <circle cx="94" cy="98" r="34" fill="#fff7dc"/><circle cx="94" cy="98" r="22" fill="#e7824f"/><circle cx="94" cy="98" r="10" fill="#fff2cd"/>
  <path d="M94 98L142 50" stroke="#c37227" stroke-width="5" stroke-linecap="round"/><path d="M136 56l3-20 17-14 1 18 17 3-15 16Z" fill="#ffca62"/><path d="M136 56l21-16 17 3-15 16Z" fill="#f4a83f"/>
  ${coin(154, 138, 0.42, 14)}`,
  idea: `<path d="M100 32a44 44 0 0 1 25 80q-5 4-5 13H80q0-9-5-13a44 44 0 0 1 25-80Z" fill="#c37227"/><path d="M100 27a44 44 0 0 1 25 80q-5 4-5 13H80q0-9-5-13a44 44 0 0 1 25-80Z" fill="#ffca62"/>
  <path d="M108 28a44 44 0 0 1 17 79q-5 4-5 13H104Q140 82 108 28Z" fill="#f4a83f"/><path d="M68 74a33 33 0 0 1 19-31" fill="none" stroke="#fff1b8" stroke-width="5" stroke-linecap="round"/>
  <path d="M100 119V88M100 96Q82 96 80 78Q99 78 100 96M100 90Q102 70 121 69Q121 89 100 90" fill="#267659" stroke="#267659" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <rect x="79" y="119" width="42" height="11" rx="5" fill="url(#jade)"/><rect x="82" y="131" width="36" height="10" rx="5" fill="#2c7056"/><path d="M90 143h20q-2 9-10 9t-10-9Z" fill="#0d392e"/>`,
  chat: `<path d="M48 54H122Q134 54 134 66V102Q134 114 122 114H82L62 132V114H48Q36 114 36 102V66Q36 54 48 54Z" fill="#0d392e"/>
  <path d="M48 49H122Q134 49 134 61V97Q134 109 122 109H82L62 127V109H48Q36 109 36 97V61Q36 49 48 49Z" fill="url(#jade)"/><rect x="43" y="56" width="84" height="46" rx="8" ${stitch}/>
  <path d="M56 72h54M56 86h32" stroke="#bcd6a7" stroke-width="5.500" stroke-linecap="round"/>
  <path d="M100 92H152Q163 92 163 103V127Q163 138 152 138H150V153L132 138H100Q89 138 89 127V103Q89 92 100 92Z" fill="#c37227"/>
  <path d="M100 88H152Q163 88 163 99V123Q163 134 152 134H150V149L132 134H100Q89 134 89 123V99Q89 88 100 88Z" fill="#ffca62"/>
  <g fill="#c37227"><circle cx="110" cy="111" r="4.800"/><circle cx="126" cy="111" r="4.800"/><circle cx="142" cy="111" r="4.800"/></g>`,
});
// Any round mark (avatar, category, token) standing on the illustration stage; a corner coin marks an outcome.
const onStage = (inner, glyph) => `<div class="stageMark">${spot(glyph ? spotCoin(glyph) : '')}${inner}</div>`;
// Ledger.
spots.ledger = `<g transform="rotate(-6 100 98)"><rect x="56" y="46" width="88" height="110" rx="10" fill="#0d392e"/><rect x="56" y="41" width="88" height="110" rx="10" fill="url(#jade)"/>
  <path d="M66 41H74V151H66Q56 151 56 141V51Q56 41 66 41Z" fill="#174e3d"/><rect x="82" y="52" width="52" height="88" rx="6" ${stitch}/>
  <rect x="90" y="66" width="36" height="24" rx="5" fill="#fff7dc"/><path d="M96 74h24M96 82h14" stroke="#d79956" stroke-width="3" stroke-linecap="round"/>
  <path d="M116 146v22l7-6 7 6v-22Z" fill="#e7824f"/></g>${coin(152, 62, 0.46, 12)}${coin(46, 142, 0.36, -14)}`;
// Templates.
spots.slips = `<g transform="rotate(-12 80 100)"><rect x="48" y="54" width="66" height="92" rx="9" fill="#f4a83f"/><rect x="56" y="64" width="50" height="10" rx="5" fill="#ffdf86"/><path d="M56 86h50M56 98h34" stroke="#ffdf86" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="rotate(7 118 98)"><rect x="84" y="50" width="70" height="100" rx="10" fill="#0d392e"/><rect x="84" y="45" width="70" height="100" rx="10" fill="#fff7dc"/>
  <rect x="93" y="55" width="52" height="22" rx="7" fill="url(#jade)"/><circle cx="105" cy="66" r="6" fill="#ffca62"/><path d="M116 66h22" stroke="#bcd6a7" stroke-width="4" stroke-linecap="round"/>
  <path d="M93 90h52M93 102h36M93 114h44" stroke="#ecd39b" stroke-width="4.5" stroke-linecap="round"/><rect x="93" y="126" width="34" height="10" rx="5" fill="#478765"/></g>
  <circle cx="154" cy="134" r="17" fill="#c37227"/><circle cx="154" cy="131" r="17" fill="#ffca62"/><circle cx="154" cy="131" r="12.5" fill="#f4a83f" stroke="#ffdf86" stroke-width="1.6"/>
  <path d="M156 121l-8 11h6.500l-2.500 9 8-11h-6.500Z" fill="#fff1b8"/>`;
// Reports: the month in review.
spots.review = `<rect x="50" y="144" width="100" height="9" rx="4.5" fill="#0d392e"/>
  <rect x="60" y="106" width="22" height="40" rx="6" fill="#88af86"/><rect x="89" y="82" width="22" height="64" rx="6" fill="#478765"/>
  <rect x="118" y="60" width="22" height="86" rx="6" fill="#0d392e"/><rect x="118" y="56" width="22" height="86" rx="6" fill="url(#jade)"/>
  <path d="M60 94Q94 72 124 44" fill="none" stroke="#f4a83f" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="3 6"/>
  ${coin(132, 38, 0.46, -8)}${coin(52, 140, 0.34, -14)}${sparkle(156, 84, 0.5)}`;
// A shared pot for the Shared funds balance card.
const potArt = `<svg class="totalArt" viewBox="0 0 90 110" aria-hidden="true">${coin(26, 52, 0.3, -16)}${coin(49, 38, 0.38, 0)}${coin(72, 52, 0.3, 16)}<path d="M14 76H84Q84 106 49 106Q14 106 14 76Z" fill="#fff7dc"/><rect x="9" y="69" width="80" height="11" rx="5.500" fill="#f4a83f"/>${sparkle(82, 20, 0.4)}</svg>`;
// A coin in the scene's corner saying what happened to the money: check, in, out or swap.
const spotCoin = (glyph) => `<circle cx="152" cy="61" r="17" fill="#c37227"/><circle cx="152" cy="58" r="17" fill="#ffca62"/><circle cx="152" cy="58" r="12.6" fill="#f4a83f" stroke="#ffdf86" stroke-width="1.6"/>
  <path d="${{ check: 'M146 58l4.5 5 8-9.5', in: 'M158 52l-11 11m0-8.5v8.500h8.500', out: 'M146 64l11-11m-8.500 0h8.500v8.500', swap: 'M144.500 54h14l-3.500-3.500M159.500 62h-14l3.500 3.500' }[glyph]}" fill="none" stroke="#fff1b8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
// Envelopes for the Funds balance card.
const envelopeArt = `<svg class="totalArt" viewBox="0 0 90 110" aria-hidden="true"><g transform="rotate(-10 40 80)"><rect x="12" y="62" width="50" height="34" rx="5" fill="#fff7dc"/><path d="M12 66l25 17 25-17" fill="none" stroke="#e2c98f" stroke-width="2"/></g>
<g transform="rotate(9 60 88)"><rect x="34" y="72" width="50" height="34" rx="5" fill="#f4a83f"/><path d="M34 76l25 17 25-17" fill="none" stroke="#ffdf86" stroke-width="2"/></g>${coin(50, 46, 0.42, -10)}${sparkle(78, 24, 0.4)}</svg>`;
// Coin stack for the Accounts balance card.
const stackArt = `<svg class="totalArt" viewBox="0 0 90 110" aria-hidden="true">${sprig(24, 112, -0.46, 8)}<g transform="translate(54 98) scale(.6)">${stack(0, 0, 4)}</g>${coin(30, 97, 0.36, -14)}${sparkle(74, 26, 0.4)}</svg>`;
// Sprig and coins tucked into the Home balance card.
const totalArt = `<svg class="totalArt" viewBox="0 0 90 110" aria-hidden="true">${sprig(72, 114, 0.6, -6)}${coin(50, 90, 0.46, -12)}${coin(76, 98, 0.4, 14)}${sparkle(24, 34, 0.4)}</svg>`;
