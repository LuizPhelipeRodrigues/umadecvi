"use client"

import { cn } from "@/lib/utils"

interface RetroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "gold" | "danger"
  children: React.ReactNode
}

export function RetroButton({
  variant = "default",
  children,
  className,
  ...props
}: RetroButtonProps) {
  const variantClasses = {
    default: "win2k-button",
    gold: "win2k-button win2k-button-gold",
    danger: "win2k-button bg-gradient-to-b from-red-400 to-red-600 text-white border-red-300 border-t-red-200 border-l-red-200 border-r-red-800 border-b-red-800"
  }

  return (
    <button
      className={cn(variantClasses[variant], className)}
      {...props}
    >
      {children}
    </button>
  )
}
