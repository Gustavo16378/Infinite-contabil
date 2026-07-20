interface SectionEyebrowProps {
  label: string;
}

// Rótulo de seção: traço dourado de 32px + texto mono dourado em maiúsculas.
export function SectionEyebrow({ label }: SectionEyebrowProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="block h-px w-8 bg-gold" />
      <p
        className="m-0 font-mono text-gold font-medium uppercase"
        style={{ fontSize: 11, letterSpacing: '0.34em' }}
      >
        {label}
      </p>
    </div>
  );
}
