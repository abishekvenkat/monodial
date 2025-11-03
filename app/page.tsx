import { Monodial } from '@/components/Monodial';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Blueprint background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="blueprint-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        </svg>
      </div>

      {/* Blueprint watch schematic background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5">
        <svg width="800" height="800" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main circle */}
          <circle cx="400" cy="400" r="300" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
          <circle cx="400" cy="400" r="280" stroke="#3b82f6" strokeWidth="1" />

          {/* Hour markers with measurement lines */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 - 90) * (Math.PI / 180);
            const x1 = 400 + 260 * Math.cos(angle);
            const y1 = 400 + 260 * Math.sin(angle);
            const x2 = 400 + 300 * Math.cos(angle);
            const y2 = 400 + 300 * Math.sin(angle);
            const x3 = 400 + 320 * Math.cos(angle);
            const y3 = 400 + 320 * Math.sin(angle);

            return (
              <g key={i}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3b82f6" strokeWidth="2" />
                <line x1={x2} y1={y2} x2={x3} y2={y3} stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="2,2" />
                <text
                  x={x3}
                  y={y3}
                  fill="#3b82f6"
                  fontSize="14"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{ fontFamily: 'monospace' }}
                >
                  {i === 0 ? '12' : i}
                </text>
              </g>
            );
          })}

          {/* Center point with dimension lines */}
          <circle cx="400" cy="400" r="5" fill="#3b82f6" />
          <line x1="100" y1="400" x2="700" y2="400" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="3,3" />
          <line x1="400" y1="100" x2="400" y2="700" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="3,3" />

          {/* Hour hand indicator */}
          <line x1="400" y1="400" x2="400" y2="220" stroke="#3b82f6" strokeWidth="2" />
          <text x="450" y="310" fill="#3b82f6" fontSize="12" style={{ fontFamily: 'monospace' }}>HOUR HAND</text>
          <text x="450" y="325" fill="#3b82f6" fontSize="10" style={{ fontFamily: 'monospace' }}>180px</text>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-6xl font-bold tracking-wider text-white mb-4">
            THE MONODIAL
          </h1>
          <p className="text-blue-400 text-sm tracking-[0.5em]">
            CONCEPT TIMEKEEPING DEVICE
          </p>
        </div>

        {/* Watch */}
        <div className="mb-16">
          <Monodial />
        </div>

        {/* Quirky text sections */}
        <div className="max-w-4xl mx-auto space-y-12 text-center">
          <div className="border border-white/20 p-8 bg-white/5 backdrop-blur-sm">
            <p className="text-white/80 text-lg leading-relaxed">
              Why do we cling to the tyranny of three hands? For centuries, we&apos;ve been
              conditioned to decipher the chaotic dance of hour, minute, and second hands.
              <span className="text-blue-400 font-bold"> The Monodial </span>
              strips away the unnecessary, leaving only what matters: the elegant sweep of time itself.
            </p>
          </div>

          <div className="border border-red-500/30 p-8 bg-red-950/20">
            <p className="text-red-300/90 text-xl font-bold mb-4">THE STRESS OF PRECISION</p>
            <p className="text-white/80 text-lg leading-relaxed">
              We&apos;ve become <span className="text-red-400">prisoners of punctuality</span>.
              Every meeting must start at exactly 2:47 PM. Every train missed by 30 seconds is a personal failure.
              We check our phones 96 times a day, not for messages, but to confirm we&apos;re not
              <span className="text-red-400"> 2 minutes behind schedule</span>. This obsession with precision
              is killing us slowly, one anxious glance at a time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-blue-500/30 p-6 bg-blue-950/20">
              <p className="text-blue-300/70 italic text-sm mb-2">
                &quot;Time is what we want most, but what we use worst.&quot;
              </p>
              <p className="text-blue-400/50 text-xs">— William Penn</p>
            </div>

            <div className="border border-blue-500/30 p-6 bg-blue-950/20">
              <p className="text-blue-300/70 italic text-sm mb-2">
                &quot;The trouble is, you think you have time.&quot;
              </p>
              <p className="text-blue-400/50 text-xs">— Jack Kornfield</p>
            </div>
          </div>

          <div className="border border-white/20 p-8 bg-white/5 backdrop-blur-sm">
            <p className="text-white/80 text-lg leading-relaxed">
              Reading a traditional watch is a <span className="text-red-400">learned behavior</span>.
              Children struggle with it. Adults glance at their wrists and still pull out their phones.
              The Monodial embraces approximation over precision, freeing us from the
              <span className="text-blue-400"> digital tyranny of exact seconds</span>.
            </p>
          </div>

          <div className="border border-red-500/30 p-8 bg-red-950/20">
            <p className="text-white/80 text-lg leading-relaxed">
              Studies show that <span className="text-red-400">time anxiety</span> is at an all-time high.
              Cortisol levels spike when we&apos;re running 5 minutes late. Heart rates increase when
              we can&apos;t find our phone to check the exact time. The Monodial asks:
              <span className="text-blue-400 font-bold"> what if we just... relaxed?</span>
            </p>
          </div>

          <div className="border border-blue-500/30 p-6 bg-blue-950/20">
            <p className="text-blue-300/70 italic text-sm mb-2">
              &quot;Time is an illusion.&quot;
            </p>
            <p className="text-blue-400/50 text-xs">— Albert Einstein</p>
          </div>

          <div className="border border-white/20 p-8 bg-white/5 backdrop-blur-sm">
            <p className="text-white/80 text-lg leading-relaxed">
              Your ancestors lived full lives knowing only if it was morning, noon, or evening.
              They built civilizations. Created art. Fell in love. All without knowing it was
              <span className="text-red-400"> exactly 3:42 and 17 seconds</span>.
              Perhaps they were onto something.
            </p>
          </div>

          <div className="border border-white/20 p-8 bg-white/5 backdrop-blur-sm">
            <p className="text-white/80 text-lg leading-relaxed">
              This is not a watch. This is a <span className="text-blue-400 font-bold">rebellion</span>.
              A statement that says we refuse to be enslaved by microseconds.
              The single hand moves with purpose, pointing the way to a
              <span className="text-blue-400"> simpler, more intuitive future</span>.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-white/40 text-xs tracking-[0.3em]">
          PATENT PENDING • DESIGN CONCEPT 2025
        </div>
      </div>
    </div>
  );
}
