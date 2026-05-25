"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Bell, AlertTriangle, Star } from "lucide-react"
import { Win2kWindow } from "./Win2kWindow"
import { RetroButton } from "./RetroButton"

interface Event {
  id: number
  date: Date
  title: string
  type: "reminder" | "warning" | "event"
  description?: string
}

const events: Event[] = [
  { id: 1, date: new Date("2026-09-01"), title: "Início das inscrições", type: "event", description: "Aberturas das inscrições para o congresso" },
  { id: 2, date: new Date("2026-09-10"), title: "Último dia para desconto", type: "warning", description: "Aproveite o valor promocional!" },
  { id: 3, date: new Date("2026-09-15"), title: "Ensaio geral", type: "reminder", description: "Ensaio do louvor às 19h" },
  { id: 4, date: new Date("2026-09-19"), title: "🦁 GERAÇÃO ELEITA - DIA 1", type: "event", description: "Primeiro dia do congresso!" },
  { id: 5, date: new Date("2026-09-20"), title: "🦁 GERAÇÃO ELEITA - DIA 2", type: "event", description: "Encerramento do congresso" },
]

const monthNames = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
]

export function EventCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date("2026-09-01"))
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)

  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const prevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1))
  }

  const getEventsForDay = (day: number) => {
    return events.filter(e => 
      e.date.getFullYear() === year &&
      e.date.getMonth() === month &&
      e.date.getDate() === day
    )
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case "reminder": return <Bell size={10} className="text-blue-400" />
      case "warning": return <AlertTriangle size={10} className="text-yellow-400" />
      case "event": return <Star size={10} className="text-[#c4a35a]" />
      default: return null
    }
  }

  return (
    <Win2kWindow title="📅 Calendário de Eventos - UMADCEVI 2026" titlebarColor="gold">
      <div className="grid md:grid-cols-[1fr,200px] gap-4">
        {/* Calendar Grid */}
        <div>
          <div className="flex items-center justify-between mb-3 bg-[#2a3d32] p-2">
            <RetroButton onClick={prevMonth}>
              <ChevronLeft size={14} />
            </RetroButton>
            <span className="text-[#c4a35a] font-bold pixel-text text-xs">
              {monthNames[month]} {year}
            </span>
            <RetroButton onClick={nextMonth}>
              <ChevronRight size={14} />
            </RetroButton>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map(day => (
              <div key={day} className="text-center text-[10px] text-[#5c6b4f] font-bold p-1 bg-[#2a3d32]">
                {day}
              </div>
            ))}

            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="p-2 bg-[#0f1d15]" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const dayEvents = getEventsForDay(day)
              const hasEvent = dayEvents.length > 0
              const isEventDay = dayEvents.some(e => e.type === "event")

              return (
                <button
                  key={day}
                  onClick={() => dayEvents.length > 0 && setSelectedEvent(dayEvents[0])}
                  className={`
                    p-2 text-center text-sm border transition-colors relative
                    ${hasEvent 
                      ? isEventDay 
                        ? "bg-[#c4a35a] text-[#1a2e23] border-[#e8d090] font-bold hover:bg-[#d4b86a]" 
                        : "bg-[#3d5244] text-[#d4cfc4] border-[#5c6b4f] hover:bg-[#4d6254]"
                      : "bg-[#1a2e23] text-[#8a9880] border-[#2a3d32] hover:bg-[#243529]"
                    }
                  `}
                >
                  {day}
                  {hasEvent && (
                    <span className="absolute top-0 right-0">
                      {getEventIcon(dayEvents[0].type)}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Event Details */}
        <div className="win2k-inset p-2">
          <div className="text-[10px] text-[#5c6b4f] mb-2 pixel-text">AVISOS</div>
          {selectedEvent ? (
            <div className="space-y-2">
              <div className="flex items-center gap-1">
                {getEventIcon(selectedEvent.type)}
                <span className="text-[#c4a35a] text-xs font-bold">{selectedEvent.title}</span>
              </div>
              <div className="text-[#8a9880] text-xs">
                📆 {selectedEvent.date.toLocaleDateString("pt-BR")}
              </div>
              <div className="text-[#d4cfc4] text-xs">
                {selectedEvent.description}
              </div>
              <RetroButton variant="gold" className="w-full text-xs mt-2">
                <Bell size={12} className="inline mr-1" />
                Lembrar
              </RetroButton>
            </div>
          ) : (
            <div className="text-[#5c6b4f] text-xs text-center py-4">
              Selecione um dia com evento para ver detalhes
            </div>
          )}

          <div className="mt-4 pt-2 border-t border-[#3d5244]">
            <div className="text-[10px] text-[#5c6b4f] mb-2 pixel-text">LEGENDA</div>
            <div className="space-y-1 text-[10px]">
              <div className="flex items-center gap-2">
                <Star size={10} className="text-[#c4a35a]" />
                <span className="text-[#d4cfc4]">Evento</span>
              </div>
              <div className="flex items-center gap-2">
                <Bell size={10} className="text-blue-400" />
                <span className="text-[#d4cfc4]">Lembrete</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle size={10} className="text-yellow-400" />
                <span className="text-[#d4cfc4]">Aviso</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Win2kWindow>
  )
}
