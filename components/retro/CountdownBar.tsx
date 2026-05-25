"use client"

import { useEffect, useState } from "react"

interface CountdownBarProps {
  targetDate: Date
  label?: string
}

export function CountdownBar({ targetDate, label = "Carregando evento..." }: CountdownBarProps) {
  const [progress, setProgress] = useState(0)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const startDate = new Date("2026-01-01").getTime()
    const endDate = targetDate.getTime()
    const totalDuration = endDate - startDate

    const updateCountdown = () => {
      const now = new Date().getTime()
      const remaining = endDate - now
      const elapsed = now - startDate

      if (remaining <= 0) {
        setProgress(100)
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      const progressPercent = Math.min((elapsed / totalDuration) * 100, 100)
      setProgress(progressPercent)

      setTimeLeft({
        days: Math.floor(remaining / (1000 * 60 * 60 * 24)),
        hours: Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((remaining % (1000 * 60)) / 1000)
      })
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-xs">
        <span className="text-[#c4a35a] pixel-text text-[8px]">{label}</span>
        <span className="text-[#d4cfc4] font-mono">{progress.toFixed(1)}%</span>
      </div>
      
      <div className="retro-progress">
        <div 
          className="retro-progress-bar retro-progress-gold"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grid grid-cols-4 gap-2 mt-3">
        {[
          { value: timeLeft.days, label: "DIAS" },
          { value: timeLeft.hours, label: "HORAS" },
          { value: timeLeft.minutes, label: "MIN" },
          { value: timeLeft.seconds, label: "SEG" }
        ].map((item) => (
          <div 
            key={item.label}
            className="text-center p-2 bg-[#0a0a0a] border-2 border-[#3d5244]"
          >
            <div className="text-[#c4a35a] text-xl font-mono font-bold">
              {String(item.value).padStart(2, "0")}
            </div>
            <div className="text-[#5c6b4f] text-[10px] pixel-text">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
