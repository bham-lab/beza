import { useMemo } from 'react'

export default function Starfield() {
  const stars = useMemo(() => {
    return Array.from({ length: 90 }, (_, i) => ({
      id: i,
      size: Math.random() * 1.6 + 0.6,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
    }))
  }, [])

  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-60" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white motion-safe:animate-twinkle motion-reduce:opacity-40"
          style={{
            width: `${s.size}px`,
            height: `${s.size}px`,
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
