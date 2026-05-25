"use client"

import { X, Minus, Square } from "lucide-react"
import { cn } from "@/lib/utils"

interface Win2kWindowProps {
  title: string
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
  titlebarColor?: "blue" | "green" | "gold"
  onClose?: () => void
}

export function Win2kWindow({
  title,
  icon,
  children,
  className,
  titlebarColor = "green",
  onClose
}: Win2kWindowProps) {
  const titlebarClass = {
    blue: "win2k-titlebar",
    green: "win2k-titlebar win2k-titlebar-green",
    gold: "win2k-titlebar win2k-titlebar-gold"
  }

  return (
    <div className={cn("win2k-window", className)}>
      <div className={titlebarClass[titlebarColor]}>
        <div className="flex items-center gap-2">
          {icon && <span className="text-white">{icon}</span>}
          <span className="text-white text-sm font-bold tracking-wide">{title}</span>
        </div>
        <div className="flex gap-1">
          <button className="w-5 h-5 bg-[#c4c0b8] border border-t-white border-l-white border-r-[#808080] border-b-[#808080] flex items-center justify-center text-xs hover:bg-[#d4d0c8]">
            <Minus size={10} className="text-black" />
          </button>
          <button className="w-5 h-5 bg-[#c4c0b8] border border-t-white border-l-white border-r-[#808080] border-b-[#808080] flex items-center justify-center text-xs hover:bg-[#d4d0c8]">
            <Square size={8} className="text-black" />
          </button>
          <button 
            onClick={onClose}
            className="w-5 h-5 bg-[#c4c0b8] border border-t-white border-l-white border-r-[#808080] border-b-[#808080] flex items-center justify-center text-xs hover:bg-[#d4d0c8]"
          >
            <X size={10} className="text-black" />
          </button>
        </div>
      </div>
      <div className="p-3 bg-[#1a2e23]">
        {children}
      </div>
    </div>
  )
}
