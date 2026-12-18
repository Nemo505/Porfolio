import React from "react";

const petals = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: 10 + Math.random() * 80,
  size: 8 + Math.random() * 10,
  sway: (Math.random() - 0.5) * 160,
  duration: 7 + Math.random() * 7,
  delay: -Math.random() * 14,
}));

const ripples = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  left: 15 + Math.random() * 70,
  top: 25 + Math.random() * 50,
  delay: -i * 0.7,
}));

const Sakura = () => {
  return (
    <div className="relative min-h-[520px] w-full overflow-hidden">

      <style>{`
        @keyframes fall {
          0% {
            transform: translate3d(0,-10vh,0) rotate(0deg);
            opacity: 0;
          }
          10% { opacity: .95; }
          50% {
            transform: translate3d(var(--sway),45vh,0)
            rotate(180deg);
          }
          88% { opacity: .95; }
          100% {
            transform: translate3d(
              calc(var(--sway) * -.4),82vh,0
            ) rotate(400deg);
            opacity: 0;
          }
        }

        @keyframes ripple {
          0% {
            transform: translate(-50%,-50%) scale(.1);
            opacity: .8;
          }
          100% {
            transform: translate(-50%,-50%) scale(1);
            opacity: 0;
          }
        }

        @keyframes shimmer {
          0%,100% { transform: translateX(-2px); }
          50% { transform: translateX(2px); }
        }

        .petal {
          animation: fall var(--dur) linear var(--delay) infinite;
        }

        .ripple {
          animation: ripple 3.2s ease-out infinite;
        }

        .reflection {
          animation: shimmer 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .petal, .ripple, .reflection {
            animation: none;
          }
        }
      `}</style>

      {/* Moon */}
      <div className="absolute right-[12%] top-[10%]
        h-20 w-20 rounded-full bg-pink-50/90
        shadow-[0_0_80px_20px_rgba(255,220,235,.35)]" />

      {/* Heading
      <div className="relative z-20 px-5 pt-8 text-center">
        <h3 className="text-3xl md:text-4xl font-bold">
          After the rain
        </h3>
        <p className="mt-3 text-sm text-pink-100/90">
          Petals settle on the water, one ripple at a time.
        </p>
      </div> */}

      {/* Sakura Tree */}
      <svg
        className="absolute bottom-[26%] left-1/2 z-10
          h-[62%] w-full max-w-[400px] -translate-x-1/2"
        viewBox="0 0 400 420"
        aria-hidden="true"
      >
        <path
          d="M200 420 C196 340 205 300 190 240
          C182 205 160 180 120 150
          M190 250 C215 210 250 190 290 150
          M198 330 C170 300 140 290 105 270"
          stroke="#3b2433"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />

        <g fill="#f7a8c0">
          <circle cx="110" cy="130" r="62" />
          <circle cx="200" cy="85" r="75" />
          <circle cx="295" cy="130" r="62" />
          <circle cx="160" cy="170" r="55" />
          <circle cx="250" cy="175" r="55" />
          <circle cx="85" cy="215" r="42" />
        </g>

        <g fill="#ffd3e1">
          <circle cx="140" cy="100" r="34" />
          <circle cx="225" cy="70" r="38" />
          <circle cx="290" cy="115" r="30" />
          <circle cx="195" cy="150" r="30" />
        </g>
      </svg>

      {/* Falling Petals */}
      <div className="pointer-events-none absolute inset-0 z-30">
        {petals.map((p) => (
          <span
            key={p.id}
            className="petal absolute top-0 bg-pink-200"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 1.3}px`,
              borderRadius: "100% 0 100% 0",
              opacity: 0,
              "--sway": `${p.sway}px`,
              "--dur": `${p.duration}s`,
              "--delay": `${p.delay}s`,
            }}
          />
        ))}
      </div>

     
      <div/>

      {/* Puddle */}
      <div className="absolute bottom-[4%] left-1/2 z-20
        h-[15%] w-[85%] max-w-3xl -translate-x-1/2
        overflow-hidden rounded-[50%]
        border border-pink-200/30
        bg-gradient-to-b from-[#f2a9b8]/70
        via-[#7a4a7c]/70 to-[#2a1b3d]/80">

        {/* Reflection */}
        <svg
          className="reflection absolute left-1/2 top-0
            h-[180%] w-1/2 -translate-x-1/2
            -scale-y-100 opacity-40 blur-[2px]"
          viewBox="0 0 400 420"
          aria-hidden="true"
        >
          <g fill="#f7a8c0">
            <circle cx="110" cy="130" r="62" />
            <circle cx="200" cy="85" r="75" />
            <circle cx="295" cy="130" r="62" />
            <circle cx="160" cy="170" r="55" />
            <circle cx="250" cy="175" r="55" />
          </g>
        </svg>

        {/* Ripples */}
        <div className="absolute inset-0">
          {ripples.map((r) => (
            <span
              key={r.id}
              className="ripple absolute rounded-[50%]
                border border-pink-50/70"
              style={{
                left: `${r.left}%`,
                top: `${r.top}%`,
                width: "90px",
                height: "30px",
                animationDelay: `${r.delay}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sakura;
