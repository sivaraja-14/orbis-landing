const brands = [
  { name: 'Northwind', style: 'sans' },
  { name: 'HALCYON', style: 'serif' },
  { name: 'meridian', style: 'light' },
  { name: 'FORMA', style: 'wide' },
  { name: 'vela', style: 'mono' },
  { name: 'ALTURAS', style: 'caps' },
]

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {brands.map((brand) => (
        <span key={brand.name} className={`brand-logo bl-${brand.style}`}>
          {brand.name}
        </span>
      ))}
    </div>
  )
}

export function Marquee() {
  return (
    <section className="logo-strip" aria-label="Trusted by operations teams">
      <div className="container logo-strip-inner">
        <p className="logo-strip-label">Trusted by operations teams at</p>
        <div className="marquee">
          <div className="marquee-track">
            <Group />
            <Group hidden />
          </div>
        </div>
      </div>
    </section>
  )
}
