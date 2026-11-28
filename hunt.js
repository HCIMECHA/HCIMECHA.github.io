/* hunt.js : 클로버 찾기 게임. 클로버를 처음 눌렀을 때만 불러옵니다. 캐릭터 그림은 assets/dino/ 에서 바꿀 수 있습니다. */
function createHunt(root, onExit) {
  root.innerHTML = `<style>
  :host {
    --lime: #c6f03a; --lime-hi: #eaff8f; --night: #04120c;
    --rbg: #eceaf6; --rink: #15134a; --rsub: #4a4778; --rcard: #ffffff; --rline: #d9d5ea; --wall1: #f6f4fd; --wall2: #e2dff2; --floor: #d6d2e8; --grid: rgba(21,19,74,.09);
    --mono: "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace;
    --sans: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  *, *::before, *::after { box-sizing: border-box; }
  #huntRoot { position: fixed; inset: 0; overflow: hidden; margin: 0; background: var(--night); font-family: var(--mono); color: #d9ffd0; }
  button { font: inherit; color: inherit; cursor: pointer; }
  :focus-visible { outline: 3px solid var(--lime); outline-offset: 3px; }

  /* ───────── meadow ───────── */
  #bg { position: fixed; inset: 0; z-index: 0; background: radial-gradient(120% 90% at 50% 38%, #11402a 0%, #0a2616 55%, #04100a 100%); }
  #grass { position: fixed; inset: 0; z-index: 1; width: 100%; height: 100%; pointer-events: none; opacity: .75; }
  #field { position: fixed; inset: 0; z-index: 2; cursor: crosshair; touch-action: none; transition: opacity .9s ease; }
  .clover { position: absolute; width: var(--w); height: var(--w); margin: calc(var(--w) / -2) 0 0 calc(var(--w) / -2); pointer-events: none; }
  .cl { display: block; width: 100%; height: 100%; overflow: visible; opacity: var(--o, 1);
        color: color-mix(in srgb, var(--cc), var(--lime-hi) calc(var(--p, 0) * 100%));
        rotate: var(--r); scale: calc(var(--s) + var(--p, 0) * .9);
        animation: sway var(--sd) ease-in-out var(--sl) infinite;
        transition: opacity .35s var(--gd, 0ms), scale .12s linear; }
  #field.calm .cl { animation: none; }
  @keyframes sway { 0%, 100% { rotate: calc(var(--r) - 5deg); } 50% { rotate: calc(var(--r) + 5deg); } }
  #field.fade .cl { opacity: 0; }
  .clover.target { z-index: 3; transform-origin: 50% 60%; will-change: transform; }
  .tstem { position: absolute; left: 0; top: 0; pointer-events: none; overflow: visible; z-index: 2; }
  .tshadow { position: absolute; width: calc(var(--w) * .75); height: 12px; margin: -6px 0 0 calc(var(--w) * -.375); border-radius: 50%; background: rgba(0,0,0,.5); filter: blur(3px); pointer-events: none; transition: opacity .3s; }
  .poof { position: fixed; z-index: 4; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; border: 2px solid var(--lime); pointer-events: none; animation: poof .55s ease-out forwards; }
  @keyframes poof { to { transform: scale(4.5, 1.6); opacity: 0; } }
  .clover.awake .cl { opacity: 1; }
  .clover.run .cl { color: color-mix(in srgb, var(--cc), var(--lime-hi) 55%); }
  .clover.hit { z-index: 4; }
  .clover.hit .cl { scale: 2.4; color: var(--lime-hi); animation: none; opacity: 1 !important; filter: drop-shadow(0 0 12px var(--lime)); }
  #field.gone { opacity: 0; pointer-events: none; }

  #glyphs { position: fixed; inset: 0; z-index: 2; display: grid; pointer-events: none; transition: opacity .9s ease; }
  #glyphs .g { display: grid; place-items: center; font: 600 22px/1 var(--mono); color: var(--lime); text-shadow: 0 0 10px var(--lime); opacity: 0; transition: opacity .3s var(--gd, 0ms); }
  #glyphs.on .g { opacity: 1; }
  #glyphs.on .g.open { transform: perspective(320px) rotateY(90deg) scale(.4); opacity: 0; transition: transform .5s cubic-bezier(.6, 0, .3, 1) var(--od), opacity .45s ease var(--od); }
  #glyphs.gone { opacity: 0; }

  #frame { position: fixed; inset: 0; z-index: 3; width: 100%; height: 100%; pointer-events: none; }
  #framePath { fill: none; stroke: var(--lime); stroke-width: 3; stroke-linecap: round; filter: drop-shadow(0 0 8px var(--lime)); transition: stroke-dashoffset 1s cubic-bezier(.6, 0, .3, 1), opacity .6s; }
  #reticle { position: fixed; left: 0; top: 0; width: 0; height: 0; z-index: 4; pointer-events: none; opacity: 0; transition: opacity .3s; }
  #reticle::before { content: ""; position: absolute; left: -120px; top: -120px; width: 240px; height: 240px; border-radius: 50%; border: 1.5px solid rgba(198,240,58,.75); box-shadow: inset 0 0 36px rgba(198,240,58,.16); }
  #reticle::after { content: ""; position: absolute; left: -14px; top: -14px; width: 28px; height: 28px;
        background: linear-gradient(var(--lime), var(--lime)) center / 100% 2px no-repeat, linear-gradient(var(--lime), var(--lime)) center / 2px 100% no-repeat; }
  .ping, .hintring { position: fixed; z-index: 4; border-radius: 50%; pointer-events: none; }
  .ping { width: 20px; height: 20px; margin: -10px 0 0 -10px; border: 2px solid #ff7fbd; animation: ping .6s ease-out forwards; }
  @keyframes ping { to { transform: scale(4); opacity: 0; } }
  .hintring { width: 340px; height: 340px; margin: -170px 0 0 -170px; border: 2px dashed var(--lime); animation: hint 3.2s ease-out forwards; }
  @keyframes hint { 0% { opacity: 0; transform: scale(1.3); } 20% { opacity: .9; } 100% { opacity: 0; transform: scale(.8); } }

  /* ───────── HUD ───────── */
  #hud { position: fixed; inset: 0; z-index: 5; pointer-events: none; transition: opacity .5s; }
  #hud.done { opacity: 0; }
  #hud > * { pointer-events: auto; }
  .tl { position: absolute; left: 20px; top: calc(18px + env(safe-area-inset-top, 0px)); font-size: 13px; letter-spacing: .16em; color: var(--lime); line-height: 1.6; pointer-events: none; }
  .topr { position: absolute; right: 20px; top: calc(12px + env(safe-area-inset-top, 0px)); display: flex; gap: 10px; }
  .pill { background: rgba(3,16,10,.78); border: 1px solid rgba(198,240,58,.5); color: var(--lime); border-radius: 999px; padding: 10px 18px; font-size: 14px; letter-spacing: .06em; min-height: 44px; }
  .pill[aria-pressed="true"] { background: var(--lime); color: #04120c; }
  .tune { position: absolute; right: 16px; top: calc(66px + env(safe-area-inset-top, 0px)); width: 320px; max-height: calc(100vh - 230px); overflow: auto; background: rgba(3,16,10,.92); backdrop-filter: blur(8px);
          border: 1px solid rgba(198,240,58,.4); border-radius: 16px; padding: 12px 14px; font-size: 12px; line-height: 1.35; color: #d9ffd0; }
  .tune[hidden] { display: none; }
  .th { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; color: var(--lime); letter-spacing: .12em; font-size: 12px; }
  .tune .x { background: none; border: 0; color: var(--lime); font-size: 22px; line-height: 1; min-width: 36px; min-height: 36px; }
  .trow { margin: 0 0 11px; }
  .trow label { display: flex; justify-content: space-between; gap: 8px; }
  .trow label small { display: block; color: #9bd89b; }
  .trow output { color: var(--lime); font-weight: 600; white-space: nowrap; }
  .trow input[type=range] { width: 100%; accent-color: var(--lime); margin: 5px 0 0; }
  .tb { display: flex; gap: 8px; margin-top: 4px; flex-wrap: wrap; }
  .pill.sm { padding: 6px 14px; font-size: 12px; min-height: 34px; }
  .tnote { margin: 10px 0 0; font-size: 11px; color: #9bd89b; word-break: break-all; }
  .pill:hover, .hintbtn:hover { background: var(--lime); color: #04120c; }
  .bar { position: absolute; left: 16px; right: 16px; bottom: calc(16px + env(safe-area-inset-bottom, 0px)); display: flex; align-items: center; gap: 22px; flex-wrap: wrap;
         background: rgba(3,16,10,.8); backdrop-filter: blur(8px); border: 1px solid rgba(198,240,58,.35); border-radius: 22px; padding: 10px 20px; }
  #hudRobot { width: 104px; flex: none; }
  #say { flex: 1 1 260px; font-size: 16px; line-height: 1.45; min-width: 200px; }
  .meter { flex: 0 0 280px; }
  .meter .row { display: flex; justify-content: space-between; font-size: 13px; letter-spacing: .14em; color: var(--lime); margin-bottom: 8px; }
  .track { height: 10px; border-radius: 6px; background: rgba(198,240,58,.16); overflow: hidden; }
  #fill { height: 100%; width: 0; background: linear-gradient(90deg, #6a5cff, #ff7fbd, #ffb52e, var(--lime)); background-size: 280px 100%; border-radius: 6px; transition: width .15s linear; }
  .hintbtn { background: transparent; border: 1px solid rgba(198,240,58,.6); color: var(--lime); border-radius: 999px; padding: 10px 20px; font-size: 14px; letter-spacing: .06em; min-height: 44px; }

  /* ───────── robot ───────── */
  .robot { display: block; width: 100%; height: auto; overflow: visible; }
  .robot .eye { transform-origin: 0 0; transition: transform .25s cubic-bezier(.3, 1.5, .5, 1); }
  .robot .eh { opacity: 0; transition: opacity .2s; }
  .robot .pu { transition: transform .08s linear; }
  .robot .mouth { transition: fill .2s; }
  .robot[data-mood="cold"] .eye { transform: scale(1, .5); }
  .robot[data-mood="hot"] .eye { transform: scale(1.18); }
  .robot[data-mood="hot"] .mouth { fill: rgba(228,255,112,.35); }
  .robot[data-mood="happy"] .ey, .robot[data-mood="happy"] .pu { opacity: 0; }
  .robot[data-mood="happy"] .eh { opacity: 1; }
  .robot[data-mood="happy"] .mouth { fill: #e4ff70; }
  .robot[data-mood="happy"] { animation: hop .5s ease-out; }
  @keyframes hop { 40% { transform: translateY(-14px); } }

  /* ───────── the window the door opens onto: a short "found it" card ───────── */
  #portal { position: fixed; inset: 0; z-index: 1; visibility: hidden; opacity: 0; clip-path: inset(50% 50% 50% 50% round 0px 0px 0px 0px); pointer-events: none; }
  #portal.on { visibility: visible; opacity: 1; }
  #portal.live { pointer-events: auto; }
  .win { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 10px; text-align: center; padding: 24px;
         background: linear-gradient(135deg, #f9fafb 0%, #d7dbdf 38%, #eef0f2 62%, #bfc5cb 100%); color: #0e4a2b; font-family: var(--sans); }
  .win img { width: clamp(130px, 34vh, 260px); height: auto; filter: drop-shadow(0 10px 16px rgba(14,74,43,.25)); animation: winpop .9s cubic-bezier(.3,1.5,.5,1) both; }
  .win h2 { margin: 6px 0 0; font-size: clamp(26px, 5vw, 44px); font-weight: 800; letter-spacing: -.02em; }
  .win p { margin: 0; font-size: clamp(15px, 2vw, 19px); font-weight: 500; color: #2b4a3a; }

  /* the glyph wave is a message, not noise: loose jamo flicker, then lock into syllables */
  #glyphs .g { font-family: var(--mono), 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif; font-size: 24px; transition: opacity .3s var(--gd, 0ms), color .6s ease, text-shadow .6s ease; }
  #glyphs .g.lock { color: #e4ffd8; text-shadow: 0 0 12px rgba(190, 255, 120, .55); }
  @keyframes winpop { from { transform: scale(.4) rotate(-12deg); opacity: 0; } }

  /* the character that celebrates the catch: pops out of the status bar where the robot sits */
  #hudRobot { position: relative; height: 98px; }
  #hudRobot .robot { display: none; }
  #hudMood { position: absolute; left: 50%; bottom: -6px; width: 118px; height: auto; translate: -50% 0; transform-origin: 50% 100%; pointer-events: none;
             filter: drop-shadow(0 6px 12px rgba(0,0,0,.45)); }
  #hudRobot.caught #hudMood { display: none; }
  #hudMood[data-m="cold"] { animation: breathe 3.4s ease-in-out infinite; }
  #hudMood[data-m="hot"] { animation: jitter .24s ease-in-out infinite; }
  @keyframes breathe { 50% { transform: scale(1.025, 1.03); } }
  @keyframes jitter { 25% { transform: rotate(-1.6deg); } 75% { transform: rotate(1.6deg); } }
  #hudHappy { display: none; position: absolute; left: 50%; bottom: -4px; width: 112px; height: auto; transform-origin: 50% 100%; pointer-events: none;
              filter: drop-shadow(0 6px 12px rgba(0,0,0,.45)); translate: -50% 0; }
  #hudRobot.caught #hudHappy { display: block; animation: dinoPop .65s cubic-bezier(.3,1.5,.5,1) both; }
  #hudRobot.caught .robot { visibility: hidden; }
  @keyframes dinoPop { from { transform: scale(.45) translateY(24px); opacity: 0; } }

  @media (max-width: 900px) {
    .topr { flex-direction: column; align-items: flex-end; gap: 6px; } .pill { padding: 6px 14px; min-height: 36px; font-size: 13px; }
    .bar { gap: 8px 14px; padding: 8px 14px; border-radius: 18px; }
    #hudRobot { width: 84px; height: 66px; } #hudMood { width: 92px; } #hudHappy { width: 92px; }
    #say { flex: 1 1 120px; min-width: 0; font-size: 13px; line-height: 1.35; }
    .meter { flex: 1 1 60%; }
    .meter .row { margin-bottom: 5px; font-size: 11px; }
    .hintbtn { padding: 8px 16px; }
    .tl { font-size: 11px; }
    .tune { left: 12px; right: 12px; width: auto; top: calc(104px + env(safe-area-inset-top, 0px)); max-height: calc(100vh - 340px); }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; transition-delay: 0s !important; }
  }
</style><div id="huntRoot"><svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <path id="ht" d="M12 21C-2 11 3 1 9 3C11 3.6 12 5 12 6C12 5 13 3.6 15 3C21 1 26 11 12 21Z"/>
    <g id="lf"><use href="#ht"/><use href="#ht" fill="#ffffff" fill-opacity=".26" transform="translate(12 10.5) scale(.5) translate(-12 -12)"/></g>
    <g id="c3" fill="currentColor">
      <use href="#lf" transform="translate(50 50) rotate(0) scale(2.4) translate(-12 -21)"/>
      <use href="#lf" transform="translate(50 50) rotate(120) scale(2.4) translate(-12 -21)"/>
      <use href="#lf" transform="translate(50 50) rotate(240) scale(2.4) translate(-12 -21)"/>
    </g>
    <g id="c4" fill="currentColor">
      <use href="#lf" transform="translate(50 50) rotate(45) scale(2.3) translate(-12 -21)"/>
      <use href="#lf" transform="translate(50 50) rotate(135) scale(2.3) translate(-12 -21)"/>
      <use href="#lf" transform="translate(50 50) rotate(225) scale(2.3) translate(-12 -21)"/>
      <use href="#lf" transform="translate(50 50) rotate(315) scale(2.3) translate(-12 -21)"/>
    </g>
    <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaff8f"/><stop offset=".55" stop-color="#bfe82e"/><stop offset="1" stop-color="#8dc01a"/></linearGradient>
    <radialGradient id="lr" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#f1ffb0"/><stop offset=".6" stop-color="#bfe82e"/><stop offset="1" stop-color="#86b81a"/></radialGradient>
    <linearGradient id="wh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f1effa"/><stop offset="1" stop-color="#d7d3e8"/></linearGradient>
    <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25226e"/><stop offset="1" stop-color="#15134a"/></linearGradient>
    <g id="gh"><use href="#ht" fill="url(#lg)" stroke="#ffffff" stroke-opacity=".8" stroke-width=".5"/><use href="#ht" fill="#ffffff" fill-opacity=".4" transform="translate(11 10) scale(.55) translate(-12 -12) translate(-1.2 -.6)"/></g>
  </defs>
</svg>

<div id="bg"></div>
<svg id="grass" aria-hidden="true"></svg>

<div id="portal" inert aria-hidden="true">
  <div class="win" role="status">
    <img id="winDino" alt="A happy green dinosaur being patted by a robot hand, holding a four-leaf clover">
    <h2>Found it. Luck moves.</h2>
    <p>You caught it, and now it passes on. Heading back…</p>
  </div>
</div>

<div id="field" aria-hidden="true"></div>
<div id="glyphs" aria-hidden="true"></div>
<svg id="frame" aria-hidden="true"><path id="framePath"/></svg>
<div id="reticle" aria-hidden="true"></div>

<div id="hud">
  <div class="tl">LUCKY.SYS<br>FIELD SCAN / ACTIVE</div>
  <div class="topr"><button class="pill" id="tuneBtn" type="button" aria-pressed="false" aria-controls="tune">Tune</button><button class="pill" id="calm" type="button" aria-pressed="false" title="Fewer, larger, calmer clovers">Calm view</button><button class="pill" id="skip" type="button">Skip the hunt →</button><button class="pill" id="exit" type="button" aria-label="Leave the game and go back to the homepage">× Back</button></div>
  <div class="bar">
    <div id="hudRobot"><img id="hudMood" alt="" data-m="cold"><img id="hudHappy" alt="A happy green dinosaur"></div>
    <p id="say" role="status" aria-live="polite" style="margin:0">hi! somewhere in this meadow hides a four-leaf clover. sweep the lens to find it, but go gently. it’s shy.</p>
    <div class="meter">
      <div class="row"><span>SIGNAL</span><span id="zone">COLD</span></div>
      <div class="track"><div id="fill"></div></div>
    </div>
    <button class="hintbtn" id="hint" type="button">Hint</button>
  </div>
  <aside class="tune" id="tune" hidden aria-label="Tune the clover">
    <div class="th"><b>TUNE THE CLOVER</b><button class="x" id="tuneClose" type="button" aria-label="Close tuning panel">×</button></div>
    <div id="tuneBody"></div>
    <div class="tb"><button class="pill sm" id="tuneRespawn" type="button">Respawn</button><button class="pill sm" id="tuneReset" type="button">Reset</button><button class="pill sm" id="tuneCopy" type="button">Copy</button></div>
    <p class="tnote" id="tuneNote"></p>
  </aside>
</div>

<template id="robotTpl">
  <svg class="robot" viewBox="0 0 320 300" role="img" aria-label="A friendly robot dinosaur" data-mood="warm">
    <ellipse cx="160" cy="291" rx="120" ry="8" fill="#000" fill-opacity=".2"/>
    <rect x="86" y="198" width="148" height="100" rx="50" fill="url(#wh)"/>
    <use href="#gh" transform="translate(160 272) scale(2.3) translate(-12 -21)"/>
    <ellipse cx="160" cy="204" rx="54" ry="10" fill="url(#lg)" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/>
    <use href="#gh" transform="translate(160 56) scale(2.7) translate(-12 -21)"/>
    <use href="#gh" transform="translate(116 62) rotate(-26) scale(2.2) translate(-12 -21)"/>
    <use href="#gh" transform="translate(204 62) rotate(26) scale(2.2) translate(-12 -21)"/>
    <path d="M246 64 L268 22" fill="none" stroke="#d7d3e8" stroke-width="5" stroke-linecap="round"/>
    <circle cx="270" cy="15" r="10" fill="#a63fd8"/><circle cx="267" cy="11" r="3" fill="#fff" fill-opacity=".75"/>
    <circle cx="40" cy="126" r="13" fill="url(#lr)" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/><circle cx="280" cy="126" r="13" fill="url(#lr)" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/>
    <rect x="44" y="52" width="232" height="156" rx="72" fill="url(#wh)"/>
    <rect x="66" y="74" width="188" height="118" rx="50" fill="url(#scr)"/>
    <g transform="translate(112 120)"><g class="eye">
      <circle class="ey" r="23" fill="#e4ff70"/>
      <g class="pu"><circle cx="-2" cy="4" r="11" fill="#15134a"/><circle cx="-6" cy="-1" r="3.6" fill="#fff"/></g>
      <use class="eh" href="#ht" fill="#e4ff70" transform="translate(0 15) scale(2.4) translate(-12 -21)"/>
    </g></g>
    <g transform="translate(208 120)"><g class="eye">
      <circle class="ey" r="23" fill="#e4ff70"/>
      <g class="pu"><circle cx="-2" cy="4" r="11" fill="#15134a"/><circle cx="-6" cy="-1" r="3.6" fill="#fff"/></g>
      <use class="eh" href="#ht" fill="#e4ff70" transform="translate(0 15) scale(2.4) translate(-12 -21)"/>
    </g></g>
    <ellipse cx="86" cy="162" rx="11" ry="7" fill="#ee4f9b" fill-opacity=".6"/><ellipse cx="234" cy="162" rx="11" ry="7" fill="#ee4f9b" fill-opacity=".6"/>
    <use class="mouth" href="#ht" fill="none" stroke="#e4ff70" stroke-width="2.2" stroke-linejoin="round" transform="translate(160 176) scale(1.45) translate(-12 -21)"/>
  </svg>
</template></div>`;
const $ = (s, r = root) => r.querySelector(s);
const $$ = (s, r = root) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ───────── the glyph wave carries a message ─────────
   Loose Korean consonants and vowels (jamo) flicker like noise, then lock into syllables, from the clover outward.
   The syllables are the preface of Hunminjeongeum (1446), written for people who had something to say and no letters to say it with,
   followed by three lines of our own. Freeze the frame after the wave settles and the grid reads as text. */
const JAMO = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ';
const rg = () => JAMO[(Math.random() * JAMO.length) | 0];
const SCRIPT = [
  '나랏말싸미 듕귁에 달아 문자와로 서로 사맛디 아니할쌔',
  '나라의 말이 중국과 달라 한자와 서로 맞지 않으니',
  '그래서 어리석은 백성이 하고 싶은 말이 있어도',
  '끝내 제 뜻을 펴지 못하는 사람이 많구나',
  '내가 이를 딱하게 여겨 새로 스물여덟 글자를 만드니',
  '사람마다 쉽게 익혀 날마다 쓰는 데 편안하게 하고자 할 따름이다',
  '뜻은 건너갈 때 비로소 살아난다',
  '행운은 머무르지 않고 건너간다',
  '찾았다면 이제 다시 건네주세요'
];
const STREAM = [...SCRIPT.join('').replace(/\s+/g, '')];
let glyphT0 = 0;
function glyphTick() {                                           // every 80 ms: unlocked cells keep flickering, locked cells rarely glitch
  const t = performance.now() - glyphT0;
  for (const o of glyphCells) {
    if (!o.locked) {
      if (t >= o.lockAt) { o.locked = true; o.el.textContent = o.ch; o.el.classList.add('lock'); } else o.el.textContent = rg();
    } else if (o.glitch) { o.glitch = false; o.el.textContent = o.ch; }
    else if (Math.random() < 0.02) { o.glitch = true; o.el.textContent = rg(); }
  }
}

const rnd = (a, b) => a + Math.random() * (b - a);
const GREENS = ['#2b6b45', '#34805a', '#3f9467', '#2f7a5f', '#4aa06e', '#2c6d56', '#3a8a5e'];
const BLADES = ['#1d5a3a', '#256b45', '#2d7a52', '#1a4e33'];
const FULL = 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)';
const HIDE = 'inset(50% 50% 50% 50% round 0px 0px 0px 0px)';

const field = $('#field'), glyphs = $('#glyphs'), grassEl = $('#grass'), portal = $('#portal'), frame = $('#frame'), fpath = $('#framePath');
const hud = $('#hud'), reticle = $('#reticle'), say = $('#say'), fill = $('#fill'), zoneEl = $('#zone'), calmBtn = $('#calm');
const hudRobot = (() => { const n = $('#robotTpl').content.firstElementChild.cloneNode(true); $('#hudRobot').appendChild(n); return n; })();
const rootEl = $('#huntRoot');
let running = false;
const hudWrap = $('#hudRobot');
const DINO = 'assets/dino/caught.webp';
$('#hudHappy').src = DINO; $('#winDino').src = DINO;
const MOOD = { cold: 'assets/dino/cold.webp', warm: 'assets/dino/warm.webp', hot: 'assets/dino/hot.webp' };
const BLUSH = 'assets/dino/blush.webp';
const hudMood = $('#hudMood');
const applyMood = () => {
  const m = hudRobot.dataset.mood; if (!MOOD[m] || hudMood.dataset.m === m && hudMood.getAttribute('src')) return;   // 'happy' is the catch pop-out
  hudMood.src = MOOD[m]; hudMood.dataset.m = m;
  if (!reduce && hudMood.animate) hudMood.animate([{ transform: 'scale(.88)' }, { transform: 'scale(1)' }], { duration: 280, easing: 'cubic-bezier(.3,1.5,.5,1)' });
};
new MutationObserver(applyMood).observe(hudRobot, { attributes: true, attributeFilter: ['data-mood'] });
hudMood.src = MOOD.cold; hudMood.dataset.m = 'cold';

let clovers = [], glyphCells = [], bounds, target, door, state = 'hunt', pointer = null, zone = '', raf = 0, lastMiss = 0, flicker = 0, calm = reduce;
calmBtn.setAttribute('aria-pressed', calm);

/* ───────── an irregular, breathing meadow (no grid, no carpet) ───────── */
function scatter(W, H) {
  const blobs = Array.from({ length: calm ? 5 : 8 }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(170, 320) }));
  const out = [], goal = calm ? 64 : 150, tries = 2400;
  for (let i = 0; i < tries && out.length < goal; i++) {
    const x = rnd(-10, W + 10), y = rnd(-10, H + 10);
    let inf = 0; for (const b of blobs) { const d = Math.hypot(x - b.x, y - b.y) / b.r; inf = Math.max(inf, Math.exp(-d * d * 1.3)); }
    if (Math.random() > .16 + .84 * inf) continue;
    const roll = Math.random();
    const w = calm ? rnd(58, 92) : (roll < .5 ? rnd(36, 52) : roll < .88 ? rnd(54, 70) : rnd(76, 98));
    if (out.some(o => Math.hypot(x - o.x, y - o.y) < (w + o.w) * .5 * 1.08)) continue;
    out.push({ x, y, w });
  }
  return out;
}
function grass(W, H) {
  const g = [], tufts = calm ? 70 : 150;
  for (let i = 0; i < tufts; i++) {
    const x = rnd(0, W), y = rnd(0, H), n = 3 + ((Math.random() * 3) | 0);
    for (let k = 0; k < n; k++) {
      const h = rnd(16, 46), lean = rnd(-14, 14), x0 = x + (k - n / 2) * 5;
      g.push(`<path d="M${x0.toFixed(0)} ${y.toFixed(0)} q${(lean / 2).toFixed(0)} ${(-h * .6).toFixed(0)} ${lean.toFixed(0)} ${(-h).toFixed(0)}" stroke="${BLADES[(Math.random() * BLADES.length) | 0]}" stroke-width="${rnd(1.2, 2.6).toFixed(1)}" fill="none" stroke-linecap="round"/>`);
    }
  }
  grassEl.setAttribute('viewBox', `0 0 ${W} ${H}`); grassEl.innerHTML = g.join('');
}
function build() {
  const W = innerWidth, H = innerHeight;
  field.innerHTML = ''; clovers = []; field.classList.toggle('calm', calm);
  const pts = scatter(W, H).sort((a, b) => a.w - b.w), frag = document.createDocumentFragment();
  for (const p of pts) {
    const el = document.createElement('div'); el.className = 'clover';
    el.style.cssText = `left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px;--w:${p.w.toFixed(0)}px;--r:${Math.round(rnd(-180, 180))}deg;--s:${rnd(.92, 1.06).toFixed(2)};--o:${(.55 + Math.min(1, (p.w - 34) / 62) * .45).toFixed(2)};--cc:${GREENS[(Math.random() * GREENS.length) | 0]};--sd:${rnd(5, 9).toFixed(1)}s;--sl:${(-rnd(0, 9)).toFixed(1)}s`;
    el.innerHTML = '<svg class="cl" viewBox="0 0 100 100"><use href="#c3"/></svg>';
    frag.appendChild(el); clovers.push({ el, x: p.x, y: p.y, w: p.w, use: el.firstChild.firstChild, p: 0 });
  }
  field.appendChild(frag);
  const barTop = $('.bar').getBoundingClientRect().top || H - 190, lo = calm ? 58 : 44, hi = calm ? 92 : 72;
  const pw = (!tuneEl.hidden && W > 760) ? 350 : 0;                     // keep clear of the Tune panel
  const ok = o => o.x > W * .08 && o.x < W * .92 - pw && o.y > H * .16 && o.y < barTop - 44;
  let pool = clovers.filter(o => ok(o) && o.w >= lo && o.w <= hi); if (!pool.length) pool = clovers.filter(ok); if (!pool.length) pool = clovers;
  target = pool[(Math.random() * pool.length) | 0];
  target.use.setAttribute('href', '#c4'); 
  Object.assign(target, { x0: target.x, y0: target.y, gx: target.x, gy: target.y, busy: false, hops: 0, restUntil: 0, stemAmt: 0, idle: false });
  target.el.classList.add('target');
  const sh = document.createElement('div'); sh.className = 'tshadow';
  sh.style.cssText = `left:${target.x.toFixed(1)}px;top:${(target.y + target.w * .36).toFixed(1)}px;--w:${target.w.toFixed(0)}px`;
  field.insertBefore(sh, target.el); target.shadow = sh;
  const NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg');
  sv.setAttribute('class', 'tstem'); sv.setAttribute('width', W); sv.setAttribute('height', H); sv.style.display = 'none';
  const sw = Math.max(3, target.w * .075).toFixed(1);
  sv.innerHTML = `<path fill="none" stroke="#2a7551" stroke-width="${sw}" stroke-linecap="round"/><path fill="none" stroke="#86e0ad" stroke-opacity=".5" stroke-width="${(sw * .32).toFixed(1)}" stroke-linecap="round" transform="translate(-${(sw * .22).toFixed(1)} 0)"/>`;
  field.insertBefore(sv, target.el); target.stem = { el: sv, a: sv.firstChild, b: sv.lastChild };
  bounds = { l: 52, r: W - 52, t: 96, b: Math.max(200, barTop - 52) };
  watchLoop();
  grass(W, H); geom();
}
function geom() {
  const W = innerWidth, H = innerHeight, dw = Math.min(520, Math.max(260, W * .34)), R = dw / 2, cx = W / 2, yT = H * .1, yB = H * .92;
  door = { cx, R, yT, yB, x1: cx - R, x2: cx + R, H };
  door.clip = `inset(${yT}px ${W - door.x2}px ${H - yB}px ${door.x1}px round ${R}px ${R}px 0px 0px)`;
  frame.setAttribute('viewBox', `0 0 ${W} ${H}`);
  fpath.setAttribute('d', `M${door.x1} ${yB} L${door.x1} ${yT + R} A${R} ${R} 0 0 1 ${door.x2} ${yT + R} L${door.x2} ${yB}`);
  const len = fpath.getTotalLength(); fpath.style.strokeDasharray = len; fpath.style.strokeDashoffset = len; fpath.style.opacity = 1;
}

/* ───────── robot eyes ───────── */
function look(x, y) {
  $$('.robot').forEach(rb => {
    const r = rb.getBoundingClientRect(); if (!r.width) return;
    const k = r.width / rb.viewBox.baseVal.width;
    $$('.eye', rb).forEach(eye => {
      const er = eye.getBoundingClientRect(), ex = er.left + er.width / 2, ey = er.top + er.height / 2;
      const a = Math.atan2(y - ey, x - ex), d = Math.hypot(x - ex, y - ey) / k, reach = Math.min(er.width / k * .2, d / 8);
      $('.pu', eye).style.transform = `translate(${Math.cos(a) * reach}px, ${Math.sin(a) * reach}px)`;
    });
  });
}

/* ───────── the four-leaf clover bolts from the lens, Luxo-style ───────── */
const flee = !reduce, LENS_R = 120;
let watch = 0;
const easeOut = u => 1 - Math.pow(1 - u, 3);
const HOP_LINES = ['eek! it’s scurrying away!', 'it’s quick. chase it!', 'there it goes again!', 'it’s getting tired…', 'almost! it’s out of breath.', 'catch it now!'];
const lerp = (a, b, u) => a + (b - a) * u, clamp01 = u => Math.max(0, Math.min(1, u)), smooth = u => u * u * (3 - 2 * u);
/* head + stem + shadow. comp: stem squashes (sy<1) and stretches (sy>1); bend buckles it sideways; drag makes the tip trail behind */
function pose(x, y, lift, sx, sy, rot, bend = 0, drag = 0) {
  const t = target, amt = t.stemAmt || 0;
  t.el.classList.toggle('awake', amt > .02);
  const REST = t.w * CFG.stem / 100 * amt;
  const comp = (sy - 1) * 3, len = REST * Math.max(.5, 1 + comp * .6);
  const hx = x, hy = y - lift + (REST - len);                 // the head sinks as the stem compresses
  const tx = x - drag, ty = y + REST - lift * .6;             // the tip stays planted and only lifts a little
  t.x = hx; t.y = hy; t.gx = x; t.gy = y;
  t.el.style.transform = `translate(${(hx - t.x0).toFixed(1)}px, ${(hy - t.y0).toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  const k = Math.max(.35, 1 - lift / 170);
  t.shadow.style.left = x.toFixed(1) + 'px'; t.shadow.style.top = (y + Math.max(REST, t.w * .36)).toFixed(1) + 'px'; t.shadow.style.transform = `scale(${k.toFixed(2)})`;
  const sd = t.stem;
  if (amt > .02) {
    const L = Math.hypot(tx - hx, ty - hy), B = CFG.stemBend / 100, buck = REST ? Math.max(0, (REST - len) / REST) : 0;
    const bs = (bend * buck * REST * 1.5 + bend * REST * .16) * B;
    const d = `M${hx.toFixed(1)} ${hy.toFixed(1)} C${(hx + bs).toFixed(1)} ${(hy + L * .33).toFixed(1)} ${(tx + bs + drag * B * .35).toFixed(1)} ${(ty - L * .33).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
    sd.a.setAttribute('d', d); sd.b.setAttribute('d', d); sd.el.style.display = '';
  } else sd.el.style.display = 'none';
}
function stemRelax() {                                          // after the escape: stay standing a moment, then tuck the stem away
  const t = target, hold = performance.now() + 900; if (t.idle) return; t.idle = true;
  const step = now => {
    if (state !== 'hunt' || t.busy) { t.idle = false; return; }
    if (now > hold) t.stemAmt *= .86;
    if (t.stemAmt < .03) { t.stemAmt = 0; pose(t.gx, t.gy, 0, 1, 1, 0); t.idle = false; return; }
    pose(t.gx, t.gy, 0, 1, 1, 0); requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function poof(x, y) {
  const p = document.createElement('div'); p.className = 'poof'; p.style.left = x + 'px'; p.style.top = y + 'px';
  rootEl.appendChild(p); p.addEventListener('animationend', () => p.remove());
}
/* tuning values. open "Tune" to try them live; they are remembered in this browser */
const DEF = { nearDist: 55, farDist: 100, nearSpeed: 70, glideSlow: 40, stem: 90, stemBend: 100, trigger: 114, outDist: 142, step: 30, air: 260, crouch: 70, gap: 60, height: 14, minHops: 3, maxHops: 7, rest: 160, tire: 8, maxEscapes: 7, wander: 0, squash: 100 };
const SCHEMA = [
  ['nearDist', 'Bouncy zone: cursor closer than', '이 거리보다 가까우면 빠르게 통통', 10, 140, 2, 'px'],
  ['farDist', 'Slide-away zone: cursor farther than', '이 거리보다 멀면 슬쩍 미끄러짐', 40, 220, 2, 'px'],
  ['nearSpeed', 'Bouncy-zone speed-up', '가까울 때 빨라지는 정도', 0, 200, 5, '%'],
  ['glideSlow', 'Slide-away slowness', '멀 때 느긋해지는 정도', 0, 150, 5, '%'],
  ['stem', 'Stem length', '줄기 길이', 30, 160, 5, '%'],
  ['stemBend', 'Stem bend amount', '줄기 휘는 정도', 0, 200, 5, '%'],
  ['trigger', 'Flee when cursor is within', '커서가 이 거리 안이면 도망', 40, 200, 2, 'px'],
  ['outDist', 'Stop once cursor is farther than', '이 거리 밖이면 멈춤', 80, 300, 2, 'px'],
  ['step', 'Step length', '한 걸음 거리', 8, 90, 1, 'px'],
  ['air', 'Hop time (bigger = slower)', '점프 시간 (클수록 느림)', 100, 700, 10, 'ms'],
  ['crouch', 'Crouch before each hop', '뛰기 전 웅크림', 0, 250, 5, 'ms'],
  ['gap', 'Pause between hops', '점프 사이 쉬는 시간', 0, 400, 5, 'ms'],
  ['height', 'Hop height', '점프 높이', 2, 50, 1, 'px'],
  ['minHops', 'Min hops per escape', '한 번 도망칠 때 최소 점프 수', 1, 8, 1, ''],
  ['maxHops', 'Max hops per escape', '최대 점프 수', 1, 14, 1, ''],
  ['rest', 'Rest after an escape', '도망친 뒤 쉬는 시간', 0, 1500, 10, 'ms'],
  ['tire', 'Slowdown per escape', '도망칠수록 느려지는 정도', 0, 25, 1, '%'],
  ['maxEscapes', 'Escapes before too tired', '몇 번 도망가면 지치는지', 1, 40, 1, ''],
  ['wander', 'Direction wobble (0 = straight away)', '방향 흔들림 (0 = 정반대)', 0, 90, 1, '°'],
  ['squash', 'Squash & stretch', '찌그러짐 정도', 0, 200, 5, '%']
];
const CFG = Object.assign({}, DEF);
try { Object.assign(CFG, JSON.parse(localStorage.getItem('luckyTune') || '{}')); } catch (_) {}
const saveCfg = () => { try { localStorage.setItem('luckyTune', JSON.stringify(CFG)); } catch (_) {} };
const tuneBody = $('#tuneBody'), tuneNote = $('#tuneNote');
const noteCfg = () => { tuneNote.textContent = JSON.stringify(CFG); };
function buildTune() {
  tuneBody.innerHTML = '';
  SCHEMA.forEach(([k, en, ko, min, max, st, unit]) => {
    const row = document.createElement('div'); row.className = 'trow';
    row.innerHTML = `<label for="t_${k}"><span>${en}<small>${ko}</small></span><output id="o_${k}"></output></label><input id="t_${k}" type="range" min="${min}" max="${max}" step="${st}">`;
    const input = $('input', row), out = $('output', row);
    const show = () => { out.textContent = CFG[k] + (unit ? ' ' + unit : ''); };
    input.value = CFG[k]; show();
    input.addEventListener('input', () => { CFG[k] = +input.value; show(); saveCfg(); noteCfg(); });
    tuneBody.appendChild(row);
  });
  noteCfg();
}
buildTune();
const tuneEl = $('#tune'), tuneBtn = $('#tuneBtn');
const setTune = on => { tuneEl.hidden = !on; tuneBtn.setAttribute('aria-pressed', on); };
tuneBtn.addEventListener('click', () => setTune(tuneEl.hidden));
$('#tuneClose').addEventListener('click', () => setTune(false));
$('#tuneReset').addEventListener('click', () => { Object.assign(CFG, DEF); saveCfg(); buildTune(); });
$('#tuneRespawn').addEventListener('click', () => { if (state === 'hunt') { build(); say.textContent = 'a new clover is hiding. try your settings.'; } });
$('#tuneCopy').addEventListener('click', async () => {
  const txt = JSON.stringify(CFG);
  try { await navigator.clipboard.writeText(txt); tuneNote.textContent = 'copied: ' + txt; } catch (_) { tuneNote.textContent = txt; }
});
addEventListener('keydown', e => { if (!running || e.key !== 'Escape') return; if (!tuneEl.hidden) setTune(false); else finish('quit'); });

function pickDest(from, away, step) {            // straight away from the cursor's center; slides along walls if blocked
  const bd = { l: bounds.l, t: bounds.t, b: bounds.b, r: (!tuneEl.hidden && innerWidth > 760) ? Math.min(bounds.r, innerWidth - 350) : bounds.r }, base = Math.atan2(from.y - away.y, from.x - away.x), wob = CFG.wander * Math.PI / 180 * rnd(-1, 1);
  const tryAng = a => { const x = from.x + Math.cos(a) * step, y = from.y + Math.sin(a) * step; return (x >= bd.l && x <= bd.r && y >= bd.t && y <= bd.b) ? { x, y } : null; };
  const first = tryAng(base + wob); if (first) return first;
  for (let k = 1; k <= 12; k++) {
    const da = k * 15 * Math.PI / 180, p1 = tryAng(base + wob + da), p2 = tryAng(base + wob - da);
    const d1 = p1 ? Math.hypot(p1.x - away.x, p1.y - away.y) : -1, d2 = p2 ? Math.hypot(p2.x - away.x, p2.y - away.y) : -1;
    if (d1 >= 0 || d2 >= 0) return d1 >= d2 ? p1 : p2;
  }
  return { x: from.x, y: from.y };
}
function startHop() {
  const t = target; if (t.busy || state !== 'hunt' || !pointer) return;
  if (t.hops >= CFG.maxEscapes) { say.textContent = 'it’s too tired to run. grab it!'; t.restUntil = performance.now() + 1500; return; }
  t.busy = true; t.idle = false; t.el.classList.add('run');
  const tire = Math.min(t.hops, 8), slow = 1 + tire * CFG.tire / 100;
  const MAXH = Math.max(CFG.minHops, CFG.maxHops - (tire >> 1)), OUT = Math.max(CFG.outDist, CFG.trigger + 8);
  hudRobot.dataset.mood = 'hot';
  let n = 0, phase = 'crouch', t0 = performance.now(), from = { x: t.gx, y: t.gy }, to = from, dir = 1, M = null;
  const plan = now => {
    from = { x: t.gx, y: t.gy };
    const dd = Math.hypot(from.x - pointer.x, from.y - pointer.y);
    const hp = smooth(clamp01((CFG.farDist - dd) / Math.max(1, CFG.farDist - CFG.nearDist)));   // 1 = cursor on top of it (bouncy), 0 = far (slide away)
    M = { hp, AIR: CFG.air * slow * lerp(1 + CFG.glideSlow / 100, 1 / (1 + CFG.nearSpeed / 100), hp),
          H: Math.max(1.5, CFG.height / slow * lerp(.1, 1.45, hp)), CROUCH: CFG.crouch * lerp(.12, .85, hp), GAP: CFG.gap * lerp(0, .6, hp),
          SQ: CFG.squash / 100 * lerp(.15, 1.25, hp), lean: lerp(11, 6, hp), need: Math.round(lerp(1, CFG.minHops, hp)) };
    to = pickDest(from, pointer, CFG.step / slow * lerp(1.9, 1, hp)); dir = to.x >= from.x ? 1 : -1; phase = 'crouch'; t0 = now; n++;
  };
  plan(t0);
  say.textContent = M.hp < .35 ? 'it slips away, quietly…' : HOP_LINES[Math.min(t.hops, HOP_LINES.length - 1)];
  const frame = now => {
    if (state !== 'hunt') { t.busy = false; t.el.classList.remove('run'); return; }
    t.stemAmt += (1 - t.stemAmt) * .22;                         // the stem unfurls as it wakes up
    const e = now - t0, { hp, AIR, H, CROUCH, GAP, SQ, lean } = M;
    if (phase === 'crouch') {                                    // anticipation: squash, stem bows backwards
      const u = CROUCH ? easeOut(Math.min(1, e / CROUCH)) : 1;
      pose(from.x, from.y, 0, 1 + .1 * SQ * u, 1 - .16 * SQ * u, -dir * lean * .4 * u, -dir * u, 0);
      if (e >= CROUCH) { phase = 'air'; t0 = now; }
    } else if (phase === 'air') {                                // launch: stem springs open, tip trails behind
      const u = Math.min(1, e / AIR), st = Math.sin(Math.PI * u), k = Math.min(1, u / .18), ux = lerp(u * u * (3 - 2 * u), u, hp);
      pose(from.x + (to.x - from.x) * ux, from.y + (to.y - from.y) * ux, H * 4 * u * (1 - u),
           lerp(1 + .1 * SQ, 1 - .08 * SQ * st, k), lerp(1 - .16 * SQ, 1 + .14 * SQ * st, k), dir * lean * st, 0, dir * st * t.w * lerp(.34, .16, hp));
      if (u >= 1) {
        const out = !pointer || Math.hypot(to.x - pointer.x, to.y - pointer.y) >= OUT;
        if ((out && n >= M.need) || n >= MAXH) { phase = 'land'; t0 = now; poof(to.x, to.y + t.w * .3); }
        else { pose(to.x, to.y, 0, 1, 1, 0); if (GAP > 0) { phase = 'gap'; t0 = now; } else plan(now); }
      }
    } else if (phase === 'gap') {
      pose(to.x, to.y, 0, 1, 1, 0); if (e >= GAP) plan(now);
    } else {                                                     // land: squash, stem buckles forward and settles
      const u = Math.min(1, e / 220), d = Math.exp(-4 * u) * Math.cos(u * Math.PI * 2.5);
      pose(to.x, to.y, 0, 1 + .14 * SQ * d, 1 - .18 * SQ * d, dir * lean * .5 * d, dir * d * .9, dir * d * t.w * .06);
      if (u >= 1) {
        pose(to.x, to.y, 0, 1, 1, 0); t.busy = false; t.hops++; t.el.classList.remove('run');
        t.restUntil = performance.now() + CFG.rest + tire * 50; zone = ''; tick(); stemRelax(); return;
      }
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
function watchLoop() {
  clearInterval(watch); if (!flee) return;
  watch = setInterval(() => {
    const t = target;
    if (state !== 'hunt' || !pointer || t.busy || performance.now() < t.restUntil) return;
    if (Math.hypot(t.x - pointer.x, t.y - pointer.y) < CFG.trigger) startHop();
  }, 90);
}

/* ───────── hunt: lens + hot/cold signal ───────── */
const LINES = { cold: 'nothing here yet. keep sweeping.', warm: 'warmer… I think. slow down.', hot: 'so hot! look closely at the leaves.' };
function tick() {
  raf = 0; if (!pointer || state !== 'hunt') return;
  reticle.style.transform = `translate(${pointer.x}px, ${pointer.y}px)`; reticle.style.opacity = 1;
  const R = 120;
  for (const o of clovers) {
    const d = Math.hypot(o.x - pointer.x, o.y - pointer.y), p = d < R ? Math.pow(1 - d / R, 1.3) : 0;
    if (p !== o.p) { o.el.style.setProperty('--p', p.toFixed(2)); o.p = p; }
  }
  const D = Math.hypot(innerWidth, innerHeight) * .5, s = Math.max(0, 1 - Math.hypot(target.x - pointer.x, target.y - pointer.y) / D), sig = Math.pow(s, 1.4);
  fill.style.width = (sig * 100).toFixed(0) + '%';
  const z = sig > .55 ? 'hot' : sig > .25 ? 'warm' : 'cold';
  if (z !== zone) { zone = z; zoneEl.textContent = z.toUpperCase(); hudRobot.dataset.mood = z; say.textContent = LINES[z]; }
}
addEventListener('pointermove', e => {
  if (!running) return;
  pointer = { x: e.clientX, y: e.clientY }; look(e.clientX, e.clientY);
  if (state === 'hunt' && !raf) raf = requestAnimationFrame(tick);
}, { passive: true });
field.addEventListener('pointerdown', e => {
  if (state !== 'hunt') return;
  pointer = { x: e.clientX, y: e.clientY }; tick();
  if (Math.hypot(target.x - e.clientX, target.y - e.clientY) < Math.max(target.w * .65, 40)) {
    if (target.gy - target.y < 24) { found(true); return; }          // only while it is on the ground
    say.textContent = 'too slow! wait for it to land.';
  }
  const p = document.createElement('div'); p.className = 'ping'; p.style.left = e.clientX + 'px'; p.style.top = e.clientY + 'px';
  rootEl.appendChild(p); p.addEventListener('animationend', () => p.remove());
  if (performance.now() - lastMiss > 1400) { lastMiss = performance.now(); say.textContent = 'that’s a three-leaf one: happiness. it grows everywhere. look for luck.'; }
});
$('#hint').addEventListener('click', () => {
  if (state !== 'hunt') return;
  const h = document.createElement('div'); h.className = 'hintring';
  h.style.left = target.x + rnd(-90, 90) + 'px'; h.style.top = target.y + rnd(-90, 90) + 'px';
  rootEl.appendChild(h); h.addEventListener('animationend', () => h.remove());
  say.textContent = 'it’s somewhere inside that ring.';
});
$('#skip').addEventListener('click', () => found(false));
calmBtn.addEventListener('click', () => {
  calm = !calm; calmBtn.setAttribute('aria-pressed', calm);
  if (state === 'hunt') { build(); say.textContent = calm ? 'calm view: fewer, bigger clovers. take your time.' : 'back to the full meadow.'; }
});

/* ───────── found: glyph wave → door → warp into the room ───────── */
function makeGlyphs() {
  const W = innerWidth, H = innerHeight, size = W < 640 ? 46 : 58, gc = Math.ceil(W / size), gr = Math.ceil(H / size), gw = W / gc, gh = H / gr, diag = Math.hypot(W, H);
  glyphT0 = performance.now(); glyphs.innerHTML = ''; glyphs.style.gridTemplateColumns = `repeat(${gc}, 1fr)`; glyphs.style.gridTemplateRows = `repeat(${gr}, 1fr)`; glyphCells = [];
  const frag = document.createDocumentFragment();
  for (let r = 0; r < gr; r++) for (let c = 0; c < gc; c++) {
    const x = (c + .5) * gw, y = (r + .5) * gh, dx = x - door.cx, el = document.createElement('span'); el.className = 'g'; el.textContent = rg();
    const gd = Math.round(300 + Math.hypot(x - target.x, y - target.y) / diag * 900); el.style.setProperty('--gd', gd + 'ms');
    const inside = y < door.yT + door.R ? (y > door.yT && Math.hypot(dx, y - (door.yT + door.R)) <= door.R + 4) : (Math.abs(dx) <= door.R + 4 && y <= door.yB);
    frag.appendChild(el); glyphCells.push({ el, inside, od: Math.round(((door.yB - y) / H) * 700 + Math.abs(dx) / door.R * 180), ch: STREAM[glyphCells.length % STREAM.length], lockAt: gd + 450 + Math.random() * 250, locked: false, glitch: false });
  }
  glyphs.appendChild(frag);
}
function found(caught) {
  if (state !== 'hunt') return;
  state = 'opening'; clearInterval(watch);
  target.stemAmt = 0; pose(target.gx, target.gy, 0, 1, 1, 0); target.shadow.style.opacity = 0;
  hudRobot.dataset.mood = 'happy'; hudWrap.classList.add('caught'); say.textContent = caught ? 'found it! quick, they’re still waiting with empty hands. opening the door…' : 'okay, I’ll walk you back. opening the door…';
  reticle.style.opacity = 0; fill.style.width = '100%'; zoneEl.textContent = 'LOCKED';
  if (reduce) { enterRoom(); return; }
  target.el.classList.add('hit');
  const diag = Math.hypot(innerWidth, innerHeight);
  clovers.forEach(o => o.el.style.setProperty('--gd', Math.round(300 + Math.hypot(o.x - target.x, o.y - target.y) / diag * 900) + 'ms'));
  makeGlyphs();
  requestAnimationFrame(() => { field.classList.add('fade'); glyphs.classList.add('on'); });
  flicker = setInterval(glyphTick, 80);
  setTimeout(openDoor, 2700);
}
function openDoor() {
  if (!running || state !== 'opening') return;
  fpath.style.strokeDashoffset = 0;
  glyphCells.forEach(o => { if (o.inside) { o.el.style.setProperty('--od', o.od + 'ms'); o.el.classList.add('open'); } });
  portal.style.transition = 'none'; portal.style.clipPath = door.clip; void portal.offsetWidth;
  portal.classList.add('on');
  setTimeout(expand, 1500);
}
function expand() {
  if (!running || state !== 'opening') return;
  portal.style.transition = 'clip-path 1s cubic-bezier(.7, 0, .2, 1)'; portal.style.clipPath = FULL;
  field.classList.add('gone'); glyphs.classList.add('gone'); fpath.style.opacity = 0; hud.classList.add('done');
  setTimeout(enterRoom, 1100);
}
function enterRoom() {                                          // the door has opened: show the short "found it" card, then go home
  if (!running) return;
  state = 'room'; clearInterval(flicker);
  portal.style.transition = 'none'; portal.style.clipPath = FULL; portal.classList.add('on', 'live');
  [field, glyphs, grassEl, hud, frame, reticle].forEach(n => n.style.display = 'none');
  setTimeout(() => { if (running && state === 'room') finish('won'); }, reduce ? 900 : 1900);
}
function finish(kind) {                                         // hand control back to the page
  if (!running) return;
  running = false; state = 'idle'; clearInterval(flicker); clearInterval(watch);
  onExit(kind, { img: BLUSH });
}
function start() {                                              // (re)start a fresh hunt
  running = true; state = 'hunt'; zone = ''; pointer = null; clearInterval(flicker); clearInterval(watch);
  portal.classList.remove('on', 'live'); portal.setAttribute('inert', ''); portal.setAttribute('aria-hidden', 'true');
  portal.style.transition = 'none'; portal.style.clipPath = HIDE;
  glyphs.innerHTML = ''; glyphs.classList.remove('on', 'gone'); field.classList.remove('fade', 'gone');
  [field, glyphs, grassEl, hud, frame, reticle].forEach(n => n.style.display = '');
  hud.classList.remove('done'); hudWrap.classList.remove('caught'); reticle.style.opacity = 0;
  build(); fill.style.width = '0'; zoneEl.textContent = 'COLD'; hudRobot.dataset.mood = 'cold';
  say.textContent = 'someone dropped a clover and it landed in my meadow. sweep the lens to find it, but go gently. it’s shy.';
}
$('#exit').addEventListener('click', () => finish('quit'));


let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (running && state === 'hunt') build(); }, 250); });
hudRobot.dataset.mood = 'cold';
portal.style.clipPath = HIDE;
state = 'idle';
return { start, found, focusExit: () => $('#exit').focus({ preventScroll: true }) };
}
