import React, { useCallback, useEffect, useRef, useState } from "react";
const STYLES = `
.ffc {
  --ffc-w: var(--ffc-size, clamp(150px, 22vw, 220px));
  --lx: 0px; --ly: 0px; --sx: 1; --sy: 1;   /* dikontrol ekspresi */
  --px: 0px; --py: 0px;                      /* dikontrol kursor / lirikan */
  display: inline-block;
  width: var(--ffc-w);
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  filter: drop-shadow(0 0 22px rgba(242, 106, 15, .28));
}
.ffc:focus-visible { outline: 2px solid #67e8f9; outline-offset: 8px; }
.ffc-bob { animation: ffc-bob 2.4s ease-in-out infinite; }
.ffc-svg { display: block; width: 100%; height: auto; overflow: visible; }

/* ---------- Antena ---------- */
.ffc-orb-glow { animation: ffc-pulse 1.8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }

/* ---------- Mata ---------- */
.ffc-eyes { transform-box: fill-box; transform-origin: center; animation: ffc-blink 4.6s infinite; }
.ffc-eye {
  fill: #FFE9CC;
  transform-box: fill-box;
  transform-origin: center;
  transform: translate(calc(var(--lx) + var(--px)), calc(var(--ly) + var(--py))) scale(var(--sx), var(--sy));
  transition: transform .2s ease, opacity .15s ease;
}
.ffc-eye-hl { fill: #fff; }
.ffc-arc  { fill: none; stroke: #FFE9CC; stroke-width: 5; stroke-linecap: round; opacity: 0; transition: opacity .15s; }
.ffc-brow { fill: none; stroke: #FFB067; stroke-width: 4; stroke-linecap: round; opacity: 0; transition: opacity .15s; }

.ffc[data-expression="surprised"] { --sx: 1.2;  --sy: 1.32; }
.ffc[data-expression="panic"]     { --sx: 1.12; --sy: 1.22; }
.ffc[data-expression="sad"]       { --sx: 1;    --sy: .86; --ly: 3px; }
.ffc[data-expression="sad"] .ffc-brow { opacity: 1; }
.ffc[data-expression="shy"] .ffc-eye  { opacity: 0; }
.ffc[data-expression="shy"] .ffc-arc  { opacity: 1; }

/* ---------- Mulut ---------- */
.ffc-mouth { opacity: 0; transition: opacity .12s; fill: none; stroke: #FFB067; stroke-width: 4.5; stroke-linecap: round; stroke-linejoin: round; }
.ffc-mouth--happy     { fill: #FF9B4A; stroke: #FF9B4A; stroke-width: 3; }
.ffc-mouth--surprised { fill: #2A1810; stroke-width: 4; }
.ffc[data-expression="smile"]     .ffc-mouth--smile,
.ffc[data-expression="happy"]     .ffc-mouth--happy,
.ffc[data-expression="surprised"] .ffc-mouth--surprised,
.ffc[data-expression="shy"]       .ffc-mouth--shy,
.ffc[data-expression="sad"]       .ffc-mouth--sad,
.ffc[data-expression="panic"]     .ffc-mouth--panic { opacity: 1; }

/* ---------- Pipi, keringat, air mata, bintang pusing ---------- */
.ffc-cheek { opacity: 0; transition: opacity .25s ease; }
.ffc[data-expression="smile"] .ffc-cheek { opacity: .18; }
.ffc[data-expression="happy"] .ffc-cheek { opacity: .3; }
.ffc[data-expression="shy"]   .ffc-cheek { opacity: .95; }
.ffc[data-expression="panic"] .ffc-cheek { opacity: .65; }

.ffc-sweat, .ffc-tear { opacity: 0; }
.ffc[data-expression="panic"] .ffc-sweat { animation: ffc-drip .7s ease-in infinite; }
.ffc[data-expression="sad"]   .ffc-tear  { animation: ffc-drip 1.6s ease-in infinite; }

.ffc-dizzy { opacity: 0; transition: opacity .2s; }
.ffc[data-dizzy="on"] .ffc-dizzy { opacity: 1; }
.ffc-star { transform-box: fill-box; transform-origin: center; }
.ffc[data-dizzy="on"] .ffc-star { animation: ffc-twinkle .8s ease-in-out infinite alternate; }
.ffc[data-dizzy="on"] .ffc-star:nth-child(2) { animation-delay: .2s; }
.ffc[data-dizzy="on"] .ffc-star:nth-child(3) { animation-delay: .4s; }
.ffc[data-dizzy="on"] .ffc-star:nth-child(4) { animation-delay: .6s; }

.ffc[data-expression="panic"] .ffc-head { animation: ffc-shake .08s linear infinite alternate; }

/* ---------- Keyframes ---------- */
@keyframes ffc-bob     { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3%); } }
@keyframes ffc-pulse   { 0%, 100% { opacity: .22; transform: scale(.9); } 50% { opacity: .5; transform: scale(1.15); } }
@keyframes ffc-blink   { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(.08); } }
@keyframes ffc-drip    { 0% { transform: translateY(0); opacity: 0; } 20% { opacity: 1; } 100% { transform: translateY(14px); opacity: 0; } }
@keyframes ffc-twinkle { from { transform: scale(.55) rotate(0deg); opacity: .5; } to { transform: scale(1.15) rotate(25deg); opacity: 1; } }
@keyframes ffc-shake   { from { transform: translateX(-1.4px); } to { transform: translateX(1.4px); } }

@media (prefers-reduced-motion: reduce) {
  .ffc *, .ffc *::before, .ffc *::after { animation: none !important; }
  .ffc-eye { transition: none; }
}
`;

const REACTIONS = ["surprised", "shy", "happy"];

const rand = (min, max) => min + Math.random() * (max - min);

export default function FlavoryFace({ label = "FlavoryAI", size }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const reactionTimer = useRef(null);
  const clicks = useRef([]);
  const nextReaction = useRef(0);

  const [hover, setHover] = useState(false);
  const [reaction, setReaction] = useState(null);

  const expression = reaction ? reaction.expression : hover ? "happy" : "smile";
  const dizzy = reaction ? reaction.dizzy : false;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let raf = 0;
    let lastMove = 0;
    let idleTimer = 0;
    let resetTimer = 0;

    const setLook = (x, y) => {
      root.style.setProperty("--px", `${x}px`);
      root.style.setProperty("--py", `${y}px`);
    };

    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = root.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.55;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, dist / (r.width * 1.1));
        setLook((dx / dist) * 5 * k, (dy / dist) * 3.5 * k);
        lastMove = performance.now();
      });
    };

    const onLeaveWindow = () => setLook(0, 0);

    const scheduleIdle = () => {
      idleTimer = window.setTimeout(
        () => {
          if (performance.now() - lastMove > 2500) {
            setLook(rand(-5, 5), rand(-2, 3));
            resetTimer = window.setTimeout(() => setLook(0, 0), 900);
          }
          scheduleIdle();
        },
        rand(3200, 6200),
      );
    };
    scheduleIdle();

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idleTimer);
      clearTimeout(resetTimer);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onLeaveWindow,
      );
    };
  }, []);

  useEffect(() => () => clearTimeout(reactionTimer.current), []);

  const react = useCallback(() => {
    const now = Date.now();
    clicks.current = clicks.current.filter((t) => now - t < 2000).concat(now);

    clearTimeout(reactionTimer.current);

    let next;
    let duration;
    if (clicks.current.length >= 5) {
      next = { expression: "panic", dizzy: true };
      duration = 2200;
      clicks.current = [];
    } else {
      next = {
        expression: REACTIONS[nextReaction.current % REACTIONS.length],
        dizzy: false,
      };
      nextReaction.current += 1;
      duration = 1400;
    }
    setReaction(next);
    reactionTimer.current = setTimeout(() => setReaction(null), duration);

    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && bodyRef.current && bodyRef.current.animate) {
      bodyRef.current.animate(
        [
          { transform: "translateY(0) scale(1)" },
          { transform: "translateY(-6%) scale(1.07)", offset: 0.35 },
          { transform: "translateY(0) scale(1)" },
        ],
        { duration: 380, easing: "cubic-bezier(.34,1.56,.64,1)" },
      );
    }
  }, []);

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      react();
    }
  };

  return (
    <div
      ref={rootRef}
      className="ffc"
      style={size ? { "--ffc-size": size } : undefined}
      data-expression={expression}
      data-dizzy={dizzy ? "on" : "off"}
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={react}
      onKeyDown={onKeyDown}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <style>{STYLES}</style>
      <div ref={bodyRef}>
        <div className="ffc-bob">
          <svg
            className="ffc-svg"
            viewBox="12 0 176 136"
            xmlns="http://www.w3.org/2000/svg"
            focusable="false"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ffc-g-head" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FFB460" />
                <stop offset="1" stopColor="#F26A0F" />
              </linearGradient>
              <path
                id="ffc-star"
                d="M0 -6 L1.8 -1.8 L6 0 L1.8 1.8 L0 6 L-1.8 1.8 L-6 0 L-1.8 -1.8 Z"
              />
            </defs>

            <g className="ffc-head">
              {/* telinga */}
              <rect
                x="20"
                y="70"
                width="20"
                height="34"
                rx="10"
                fill="#FFF4E8"
              />
              <rect x="25" y="80" width="8" height="14" rx="4" fill="#F26A0F" />
              <rect
                x="160"
                y="70"
                width="20"
                height="34"
                rx="10"
                fill="#FFF4E8"
              />
              <rect
                x="167"
                y="80"
                width="8"
                height="14"
                rx="4"
                fill="#F26A0F"
              />

              {/* antena */}
              <rect x="97" y="18" width="6" height="20" rx="3" fill="#3A2316" />
              <circle
                className="ffc-orb-glow"
                cx="100"
                cy="14"
                r="13"
                fill="#FFD27A"
              />
              <circle cx="100" cy="14" r="8" fill="#FFD27A" />
              <circle cx="97.5" cy="11.5" r="2.5" fill="#fff" />

              {/* cangkang kepala */}
              <rect
                x="34"
                y="34"
                width="132"
                height="98"
                rx="44"
                fill="url(#ffc-g-head)"
              />
              <path
                d="M52 52 Q60 42 82 40"
                fill="none"
                stroke="#fff"
                strokeOpacity=".45"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* layar wajah */}
              <rect
                x="46"
                y="48"
                width="108"
                height="70"
                rx="32"
                fill="#2A1810"
              />
              <rect
                x="46"
                y="48"
                width="108"
                height="70"
                rx="32"
                fill="none"
                stroke="#FFB067"
                strokeOpacity=".35"
                strokeWidth="2"
              />
              <path
                d="M62 56 Q76 50 96 52"
                fill="none"
                stroke="#fff"
                strokeOpacity=".12"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* alis (sedih) */}
              <path className="ffc-brow" d="M67 68 L89 60" />
              <path className="ffc-brow" d="M133 68 L111 60" />

              {/* mata bulat */}
              <g className="ffc-eyes">
                <g className="ffc-eye">
                  <ellipse cx="78" cy="78" rx="9" ry="12" />
                  <circle className="ffc-eye-hl" cx="81" cy="73" r="3" />
                </g>
                <g className="ffc-eye">
                  <ellipse cx="122" cy="78" rx="9" ry="12" />
                  <circle className="ffc-eye-hl" cx="125" cy="73" r="3" />
                </g>
              </g>
              {/* mata tersipu (^ ^) */}
              <path className="ffc-arc" d="M68 82 Q78 69 88 82" />
              <path className="ffc-arc" d="M112 82 Q122 69 132 82" />

              {/* pipi merona */}
              <g className="ffc-cheek">
                <ellipse cx="63" cy="101" rx="10" ry="6" fill="#FF6F8A" />
                <ellipse cx="137" cy="101" rx="10" ry="6" fill="#FF6F8A" />
                <path
                  d="M58 98 l3 6 M63 98 l3 6 M68 98 l3 6 M132 98 l3 6 M137 98 l3 6 M142 98 l3 6"
                  fill="none"
                  stroke="#FFD0DA"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </g>

              {/* variasi mulut */}
              <path
                className="ffc-mouth ffc-mouth--smile"
                d="M88 98 Q100 110 112 98"
              />
              <path
                className="ffc-mouth ffc-mouth--happy"
                d="M88 96 Q100 116 112 96 Z"
              />
              <ellipse
                className="ffc-mouth ffc-mouth--surprised"
                cx="100"
                cy="106"
                rx="6"
                ry="8"
              />
              <path
                className="ffc-mouth ffc-mouth--shy"
                d="M91 101 Q95.5 96 100 101 T109 101"
              />
              <path
                className="ffc-mouth ffc-mouth--sad"
                d="M90 108 Q100 98 110 108"
              />
              <path
                className="ffc-mouth ffc-mouth--panic"
                d="M87 104 L92 98 L97 105 L102 98 L107 105 L113 99"
              />

              {/* air mata & keringat */}
              <path
                className="ffc-tear"
                d="M70 94 Q74 101 70 105 Q66 101 70 94 Z"
                fill="#8FD8FF"
              />
              <path
                className="ffc-sweat"
                d="M152 46 Q158 56 152 62 Q146 56 152 46 Z"
                fill="#8FD8FF"
              />
            </g>

            {/* bintang pusing */}
            <g className="ffc-dizzy" fill="#FFD27A">
              <use className="ffc-star" href="#ffc-star" x="56" y="30" />
              <use className="ffc-star" href="#ffc-star" x="144" y="30" />
              <use className="ffc-star" href="#ffc-star" x="76" y="9" />
              <use className="ffc-star" href="#ffc-star" x="124" y="9" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
