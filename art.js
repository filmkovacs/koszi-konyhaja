// Vonalrajzok: fekete kontúr, narancs és fehér kitöltés. Méretezés: viewBox, a CSS adja a szélességet.
(function(){
const S='fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"';
const O='fill="var(--or)" stroke="currentColor"';
const W='fill="var(--paper)" stroke="currentColor"';
const dot=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
const txt=(x,y,t)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-family="Rubik,sans-serif" font-weight="800" font-size="11">${t}</text>`;
window.ART={
squat:`<svg viewBox="0 0 300 290" aria-hidden="true"><g ${S}>
<path d="M30 272 H270"/><circle cx="150" cy="96" r="18" ${W}/><path d="M133 88 Q150 80 167 88" stroke-width="2"/><path d="M143 103 Q150 109 157 103" stroke-width="2"/>${dot(143,95,2.2)}${dot(157,95,2.2)}
<path d="M150 114 V192"/><path d="M150 192 L126 230 L120 268 M150 192 L174 230 L180 268"/><path d="M112 268 H126 M174 268 H188"/>
<g class="a-arm" style="transform-origin:150px 128px"><path d="M150 128 L118 98 L104 62 M150 128 L182 98 L196 62"/></g><g class="a-lift"><path d="M62 60 H238"/>
<path ${O} d="M34 44 Q30 92 36 96 H66 Q72 92 66 44 Q60 36 50 40 Q40 36 34 44 Z"/><path d="M42 40 L50 32 L58 40" stroke-width="2"/>${txt(35,78,"LISZT")}
<path ${O} d="M234 44 Q230 92 236 96 H266 Q272 92 266 44 Q260 36 250 40 Q240 36 234 44 Z"/><path d="M242 40 L250 32 L258 40" stroke-width="2"/>${txt(235,78,"LISZT")}
<g class="a-dust">${dot(24,108,2)}${dot(40,116,1.6)}${dot(58,110,2.2)}${dot(30,126,1.4)}${dot(246,110,2)}${dot(262,118,1.6)}${dot(276,106,2.2)}${dot(270,128,1.4)}</g></g>
<g class="a-drip"><path d="M176 78 q4 8 0 12 q-4 -4 0 -12" stroke-width="2"/><path d="M124 82 q4 8 0 12 q-4 -4 0 -12" stroke-width="2"/></g></g></svg>`,
fence:`<svg viewBox="0 0 300 290" aria-hidden="true"><g ${S}>
<path d="M20 272 H280"/><circle cx="78" cy="92" r="17" ${W}/><path d="M86 88 L92 89" stroke-width="2"/>${dot(84,90,2.2)}<path d="M80 100 Q86 102 90 98" stroke-width="2"/>
<path d="M82 109 L102 178"/><path d="M102 178 L140 212 L146 266 M102 178 L72 222 L46 262"/><path d="M140 266 H156 M38 262 H52"/>
<path d="M86 126 L66 108 L58 82"/><g class="a-thrust" style="transform-origin:88px 128px"><path d="M88 128 L126 124 L156 116"/><path d="M156 116 L196 104"/>
<path ${O} d="M192 88 L218 81 L225 106 L199 113 Z"/><path d="M219 84 l6 -3 M221 92 l6 -2 M223 100 l6 -2" stroke-width="2"/></g>
<path class="a-spark" style="transform-origin:214px 150px" d="M205 140 l6 -10 l2 12 l9 -6 l-4 11 l11 1 l-11 5 l7 8 l-11 -3" stroke-width="2"/>
<g class="a-parry" style="transform-origin:244px 200px"><path ${O} d="M240 140 Q214 150 216 196 Q218 240 244 246 Q270 240 272 196 Q274 150 248 140 Z"/><path d="M244 140 V108"/><circle cx="238" cy="102" r="6" ${W}/><circle cx="250" cy="102" r="6" ${W}/>
<path d="M228 180 l10 4 M260 180 l-10 4" stroke-width="2"/>${dot(235,190,2.4)}${dot(253,190,2.4)}<path d="M236 208 Q244 202 252 208" stroke-width="2"/>
<path d="M232 244 L228 268 M256 244 L262 268"/><path d="M220 268 H232 M258 268 H270"/><path d="M218 198 L196 190 L172 186"/>
<path d="M172 186 L160 184 M160 178 L148 176 M160 184 L146 184 M160 190 L148 192" stroke-width="2"/></g></g></svg>`,
bench:`<svg viewBox="0 0 300 290" aria-hidden="true"><g ${S}>
<path d="M20 272 H280"/><path d="M56 222 H236"/><path d="M76 222 V268 M216 222 V268"/><circle cx="84" cy="206" r="16" ${W}/>${dot(84,203,2.2)}<path d="M78 213 Q84 216 90 213" stroke-width="2"/>
<path d="M100 210 H188"/><path d="M188 210 L214 238 L214 268 M188 210 L232 232 L238 268"/><path d="M206 268 H220 M232 268 H246"/>
<g class="a-arm" style="transform-origin:125px 208px"><path d="M118 208 L108 174 L122 142"/><path d="M132 208 L126 174 L138 142"/></g><g class="a-lift">
<path ${O} d="M86 130 Q90 98 130 96 Q170 98 174 130 Q170 160 130 162 Q90 160 86 130 Z"/>
<path d="M104 106 Q98 130 104 154 M118 100 Q112 130 118 160 M132 98 Q126 130 132 162 M146 100 Q140 130 146 160 M160 106 Q154 130 160 154" stroke-width="2"/>
<circle cx="130" cy="129" r="6" ${W}/>${txt(100,86,"20 KG GNOCCHI")}</g><path class="a-drip" d="M66 182 q4 8 0 12 q-4 -4 0 -12" stroke-width="2"/><path class="a-flick" d="M192 120 l14 -4 M194 134 l16 0 M192 148 l14 4" stroke-width="2"/></g></svg>`,
// Kategória-ikonok a receptkártyákra (viewBox 120x80)
csirke:`<svg viewBox="0 0 120 80" aria-hidden="true"><g ${S} class="a-wig" style="transform-origin:58px 44px"><path ${O} d="M52 22 Q34 26 36 46 Q38 64 56 64 Q74 62 74 44 Q74 26 60 22 Z"/><path d="M66 28 L84 14"/><circle cx="86" cy="10" r="5" ${W}/><circle cx="90" cy="16" r="5" ${W}/>${dot(50,42,2)}${dot(60,42,2)}<path d="M49 50 Q55 56 61 50" stroke-width="2"/></g></svg>`,
teszta:`<svg viewBox="0 0 120 80" aria-hidden="true"><g ${S}><path ${W} d="M22 44 H98 Q96 70 60 70 Q24 70 22 44 Z"/><path ${O} d="M32 44 Q36 30 50 34 Q58 24 70 32 Q84 28 88 44 Z"/><path d="M44 40 q6 -6 12 0 M60 38 q6 -6 12 0" stroke-width="2"/><path class="a-twirl" d="M84 10 L66 36 M90 14 L72 38"/></g></svg>`,
gyros:`<svg viewBox="0 0 120 80" aria-hidden="true"><g ${S} class="a-bob"><path ${W} d="M30 66 L60 10 L90 66 Z"/><path ${O} d="M42 44 Q60 36 78 44 L84 56 Q60 48 36 56 Z"/><path d="M48 30 l4 6 M66 28 l-3 7 M58 22 l1 6" stroke-width="2"/><path d="M30 66 Q60 74 90 66"/></g></svg>`,
indiai:`<svg viewBox="0 0 120 80" aria-hidden="true"><g ${S}><path ${O} d="M26 36 H94 Q94 68 60 68 Q26 68 26 36 Z"/><path d="M20 36 H100"/><path d="M26 44 H16 M94 44 H104"/><path class="a-steam" d="M48 26 q4 -8 0 -16 M60 26 q4 -8 0 -16 M72 26 q4 -8 0 -16" stroke-width="2"/>${dot(50,50,2)}${dot(68,54,2)}${dot(60,46,2)}</g></svg>`,
tenger:`<svg viewBox="0 0 120 80" aria-hidden="true"><g ${S} class="a-wig" style="transform-origin:62px 40px"><path ${O} d="M34 50 Q30 22 60 18 Q90 18 92 44 Q90 60 74 62 L70 52 Q80 48 78 40 Q74 30 60 30 Q44 32 46 50 Z"/><path d="M58 30 L56 50 M70 32 L66 52" stroke-width="2"/><path d="M34 50 L22 56 L30 62 L40 56"/>${dot(84,30,2.4)}<path d="M90 26 L104 12 M92 32 L108 24" stroke-width="2"/></g></svg>`,
edes:`<svg viewBox="0 0 120 80" aria-hidden="true"><g ${S}><path ${W} d="M38 40 L44 70 H76 L82 40 Z"/><path d="M50 42 L52 70 M60 42 V70 M70 42 L68 70" stroke-width="2"/><path class="a-bob" ${O} d="M34 40 Q32 22 50 22 Q54 10 66 14 Q80 12 82 26 Q90 32 86 40 Z"/>${dot(52,30,2)}${dot(66,24,2)}${dot(74,32,2)}</g></svg>`,
csalad:`<svg viewBox="0 0 120 80" aria-hidden="true"><g ${S}><path d="M10 62 H110"/><circle cx="28" cy="30" r="9" ${W}/><circle cx="92" cy="30" r="9" ${W}/><g class="a-hop"><circle cx="50" cy="42" r="6.5" ${W}/>${dot(48,41,1.4)}${dot(52,41,1.4)}</g><g class="a-hop2"><circle cx="70" cy="42" r="6.5" ${W}/>${dot(68,41,1.4)}${dot(72,41,1.4)}</g><path d="M28 39 V62 M92 39 V62 M50 49 V62 M70 49 V62"/><path ${O} d="M44 62 Q60 50 76 62 Z"/>${dot(25,29,1.6)}${dot(31,29,1.6)}${dot(89,29,1.6)}${dot(95,29,1.6)}<path class="a-steam" d="M56 30 q4 -6 0 -12 M64 30 q4 -6 0 -12" stroke-width="2"/></g></svg>`,
reggeli:`<svg viewBox="0 0 120 80" aria-hidden="true"><g ${S}><ellipse cx="52" cy="48" rx="34" ry="20"/><path d="M86 46 L112 40"/><g class="a-bob"><path ${W} d="M36 46 Q32 34 46 34 Q52 26 62 32 Q74 30 72 42 Q76 54 62 56 Q52 62 42 56 Q30 54 36 46 Z"/><circle cx="54" cy="44" r="7" ${O}/>${dot(52,42,1.2)}</g><path class="a-steam" d="M44 22 q4 -6 0 -12 M56 20 q4 -6 0 -12 M68 22 q4 -6 0 -12" stroke-width="2"/></g></svg>`,
dice:`<svg viewBox="0 0 80 80" aria-hidden="true"><g ${S}><rect x="12" y="12" width="56" height="56" rx="12" ${W}/>${dot(28,28,5)}${dot(52,52,5)}${dot(40,40,5)}${dot(52,28,5)}${dot(28,52,5)}</g></svg>`,
lock:`<svg viewBox="0 0 120 80" aria-hidden="true"><g ${S}><rect x="40" y="34" width="40" height="34" rx="6" ${O}/><path d="M48 34 V26 Q48 14 60 14 Q72 14 72 26 V34"/>${dot(60,50,3)}<path d="M60 52 V58"/></g></svg>`
};
})();
