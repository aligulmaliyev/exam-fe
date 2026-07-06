import { useEffect, useState } from "react"
import { GRADE_EXCELLENT, GRADE_GOOD, GRADE_PASSING } from "@/lib/constants"

interface ScoreCircleProps {
  pct: number
  size?: number
  colorOverride?: string
}

export function ScoreCircle({ pct, size = 140, colorOverride }: ScoreCircleProps) {
  const [displayed, setDisplayed] = useState(0)
  const radius = (size - 20) / 2
  const circumference = 2 * Math.PI * radius

  useEffect(() => {
    let frame = 0
    const total = 60
    const animate = () => {
      frame++
      setDisplayed(Math.round((pct * frame) / total))
      if (frame < total) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [pct])

  const color = colorOverride ?? (
    pct >= GRADE_EXCELLENT
      ? "var(--color-brand-success)"
      : pct >= GRADE_GOOD
        ? "var(--color-brand-success)"
        : pct >= GRADE_PASSING
          ? "#d83b01"
          : "var(--color-brand-danger)"
  )
  const offset = circumference - (displayed / 100) * circumference

  return (
    <svg width={size} height={size}>
      <g transform={`rotate(-90, ${size / 2}, ${size / 2})`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--gauge-bg)"
          strokeWidth={12}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={12}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.016s linear" }}
        />
      </g>
      <text
        x={size / 2}
        y={size / 2 + 4}
        textAnchor="middle"
        dominantBaseline="middle"
        style={{ fontSize: 28, fontWeight: 700, fill: color }}
      >
        {displayed}%
      </text>
    </svg>
  )
}
