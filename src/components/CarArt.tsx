import { useId } from 'react'
import type { BodyStyle } from '../../shared/cars'

interface Shape {
  body: string
  glass: string
  pillars: number[]
  wheels: [number, number]
  wheelY: number
  wheelR: number
  sillY: number
  headlight: string
  taillight: string
}

// Упрощённые силуэты сбоку. Перед автомобиля справа.
const SHAPES: Record<BodyStyle, Shape> = {
  sedan: {
    body: 'M42 178 C42 158 52 150 90 146 L185 136 C212 108 250 90 305 88 L385 88 C435 90 468 114 492 134 L548 142 C568 146 572 160 572 178 Z',
    glass: 'M200 133 C222 110 256 100 305 99 L380 99 C420 101 448 118 468 134 Z',
    pillars: [335],
    wheels: [135, 470],
    wheelY: 172,
    wheelR: 36,
    sillY: 176,
    headlight: 'M538 146 L566 151 L566 159 L542 157 Z',
    taillight: 'M44 154 L60 151 L60 163 L44 165 Z',
  },
  limousine: {
    body: 'M30 178 C30 158 42 150 80 146 L170 138 C205 108 245 92 310 90 L400 90 C450 92 485 114 515 134 L560 142 C578 146 582 160 582 178 Z',
    glass: 'M185 135 C215 112 250 102 310 101 L395 101 C435 103 465 118 492 134 Z',
    pillars: [270, 345],
    wheels: [120, 500],
    wheelY: 172,
    wheelR: 36,
    sillY: 176,
    headlight: 'M548 146 L576 151 L576 159 L552 157 Z',
    taillight: 'M32 154 L48 151 L48 163 L32 165 Z',
  },
  suv: {
    body: 'M45 168 L45 76 Q45 62 58 60 L440 56 Q452 56 457 66 L474 104 L552 110 Q568 114 568 136 L568 168 Z',
    glass: 'M72 72 L436 68 L466 102 L72 102 Z',
    pillars: [190, 320],
    wheels: [135, 468],
    wheelY: 172,
    wheelR: 40,
    sillY: 164,
    headlight: 'M538 118 L564 122 L564 136 L542 134 Z',
    taillight: 'M47 110 L60 110 L60 136 L47 136 Z',
  },
  coupe: {
    body: 'M28 180 C28 164 44 156 88 152 L170 146 C210 118 270 102 340 102 C400 102 440 118 478 138 L552 146 C572 150 578 164 578 180 Z',
    glass: 'M222 141 C250 119 290 111 340 111 C385 111 415 123 440 139 Z',
    pillars: [330],
    wheels: [125, 482],
    wheelY: 172,
    wheelR: 36,
    sillY: 176,
    headlight: 'M540 150 L572 155 L572 162 L545 160 Z',
    taillight: 'M30 160 L48 156 L48 166 L30 168 Z',
  },
  liftback: {
    body: 'M34 178 C34 158 56 148 100 144 C150 106 225 86 315 84 C410 84 470 112 515 138 L554 146 C570 150 575 162 575 178 Z',
    glass: 'M168 138 C205 110 255 96 315 96 C395 96 440 114 480 138 Z',
    pillars: [330],
    wheels: [130, 475],
    wheelY: 172,
    wheelR: 36,
    sillY: 176,
    headlight: 'M540 148 L568 152 L568 160 L544 158 Z',
    taillight: 'M36 152 L56 150 L56 162 L36 164 Z',
  },
}

interface Props {
  body: BodyStyle
  color: string
  className?: string
}

export function CarArt({ body, color, className }: Props) {
  const uid = useId()
  const s = SHAPES[body]
  const shine = `${uid}-shine`
  const glass = `${uid}-glass`
  const clip = `${uid}-clip`

  return (
    <svg
      className={className}
      viewBox="0 40 600 180"
      role="img"
      aria-label="Силуэт автомобиля"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={shine} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b3a4a" />
          <stop offset="1" stopColor="#0d1218" />
        </linearGradient>
        <clipPath id={clip}>
          <path d={s.glass} />
        </clipPath>
      </defs>

      <ellipse cx="300" cy="212" rx="270" ry="10" fill="#000" opacity="0.35" />

      {/* арки колёс */}
      {s.wheels.map((x) => (
        <circle key={`arch-${x}`} cx={x} cy={s.wheelY} r={s.wheelR + 8} fill="#0a0c10" />
      ))}

      <path d={s.body} fill={color} />
      <path d={s.body} fill={`url(#${shine})`} />
      <path d={s.glass} fill={`url(#${glass})`} />
      <g clipPath={`url(#${clip})`}>
        {s.pillars.map((x) => (
          <line key={x} x1={x} y1="40" x2={x} y2="160" stroke={color} strokeWidth="5" />
        ))}
      </g>
      <path d={s.headlight} fill="#fff6c9" />
      <path d={s.taillight} fill="#d3202f" />

      {/* линия порога */}
      <path
        d={`M${s.wheels[0] + s.wheelR + 12} ${s.sillY} L${s.wheels[1] - s.wheelR - 12} ${s.sillY}`}
        stroke="#000"
        strokeOpacity="0.35"
        strokeWidth="3"
      />

      {/* колёса */}
      {s.wheels.map((x) => (
        <g key={`wheel-${x}`}>
          <circle cx={x} cy={s.wheelY} r={s.wheelR} fill="#14161a" />
          <circle cx={x} cy={s.wheelY} r={s.wheelR * 0.68} fill="#c9ced6" />
          <circle cx={x} cy={s.wheelY} r={s.wheelR * 0.5} fill="#8e949d" />
          {[0, 72, 144, 216, 288].map((a) => (
            <line
              key={a}
              x1={x}
              y1={s.wheelY}
              x2={x + Math.cos((a * Math.PI) / 180) * s.wheelR * 0.66}
              y2={s.wheelY + Math.sin((a * Math.PI) / 180) * s.wheelR * 0.66}
              stroke="#2a2d33"
              strokeWidth="3"
            />
          ))}
          <circle cx={x} cy={s.wheelY} r="5" fill="#2a2d33" />
        </g>
      ))}
    </svg>
  )
}
