export function AmbientBackground() {
    return (
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {/* Glow âmbar */}
        <div
          className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(closest-side, hsl(38 92% 58% / 0.15), transparent 70%)',
          }}
        />
        {/* Glow menta */}
        <div
          className="absolute bottom-0 right-0 h-[500px] w-[700px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(closest-side, hsl(160 60% 60% / 0.12), transparent 70%)',
          }}
        />
        {/* Grid sutil */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(hsl(40 20% 92%) 1px, transparent 1px), linear-gradient(90deg, hsl(40 20% 92%) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at center, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent 75%)',
          }}
        />
      </div>
    );
  }