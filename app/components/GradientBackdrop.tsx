const puffs = [
  { x: "-6%", y: "-8%", size: "46vmax", color: "rgb(132 94 68 / 0.72)", anim: "smoke-a 18s", delay: "0s" },
  { x: "58%", y: "-4%", size: "40vmax", color: "rgb(124 86 62 / 0.64)", anim: "smoke-b 22s", delay: "-7s" },
  { x: "8%", y: "42%", size: "42vmax", color: "rgb(140 100 74 / 0.58)", anim: "smoke-c 20s", delay: "-11s" },
  { x: "62%", y: "56%", size: "38vmax", color: "rgb(128 90 66 / 0.6)", anim: "smoke-a 24s", delay: "-5s" },
]

export function GradientBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <filter id="paper-smoke" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.006 0.009"
            numOctaves="1"
            seed="2"
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              dur="22s"
              values="0.005 0.008;0.009 0.006;0.005 0.008"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="55"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <style>{`
        @keyframes smoke-a {
          0% { transform: translate3d(-4%, 2%, 0) scale(1); }
          100% { transform: translate3d(6%, -4%, 0) scale(1.08); }
        }
        @keyframes smoke-b {
          0% { transform: translate3d(4%, -2%, 0) scale(1.04); }
          100% { transform: translate3d(-6%, 5%, 0) scale(0.94); }
        }
        @keyframes smoke-c {
          0% { transform: translate3d(-3%, 4%, 0) scale(0.96); }
          100% { transform: translate3d(5%, -3%, 0) scale(1.06); }
        }
        @media (prefers-reduced-motion: reduce) {
          .paper-drift { animation: none !important; }
        }
      `}</style>
      <div
        style={{
          position: "absolute",
          inset: "-8%",
          filter: "url(#paper-smoke) blur(14px)",
        }}
      >
        {puffs.map((puff) => (
          <span
            key={`${puff.x}-${puff.y}`}
            className="paper-drift"
            style={{
              position: "absolute",
              left: puff.x,
              top: puff.y,
              width: puff.size,
              height: puff.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${puff.color} 0%, transparent 72%)`,
              animation: `${puff.anim} ease-in-out infinite alternate`,
              animationDelay: puff.delay,
            }}
          />
        ))}
      </div>
    </div>
  )
}
