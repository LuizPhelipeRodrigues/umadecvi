"use client"

import { useState } from "react"
import { User, Mail, Phone, Church, CheckCircle, Shirt } from "lucide-react"
import { Win2kWindow } from "./Win2kWindow"
import { RetroButton } from "./RetroButton"

export function RSVPForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    church: "",
    size: "",
    days: [] as string[]
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate submission
    setTimeout(() => {
      setIsLoading(false)
      setSubmitted(true)
    }, 2000)
  }

  const toggleDay = (day: string) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }))
  }

  if (submitted) {
    return (
      <Win2kWindow title="✅ Inscrição Confirmada!" titlebarColor="gold">
        <div className="text-center py-8 space-y-4">
          <div className="w-16 h-16 mx-auto bg-[#3d7a1e] rounded-full flex items-center justify-center">
            <CheckCircle size={32} className="text-white" />
          </div>
          <div className="pixel-text text-[#c4a35a] text-sm">PARABÉNS!</div>
          <div className="text-[#d4cfc4]">
            Sua presença está confirmada para o<br/>
            <span className="text-[#c4a35a] font-bold">Congresso Geração Eleita 2026!</span>
          </div>
          <div className="win2k-inset p-3 max-w-xs mx-auto text-left text-xs">
            <div className="text-[#5c6b4f]">Detalhes enviados para:</div>
            <div className="text-[#c4a35a]">{formData.email}</div>
          </div>
          <div className="text-[10px] text-[#5c6b4f]">
            📧 Você receberá um e-mail de confirmação em breve
          </div>
          <RetroButton onClick={() => setSubmitted(false)}>
            Nova Inscrição
          </RetroButton>
        </div>
      </Win2kWindow>
    )
  }

  return (
    <Win2kWindow title="📝 Confirmar Presença - UMADCEVI 2026" titlebarColor="gold">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Personal Info */}
          <div className="space-y-3">
            <div className="text-[10px] text-[#5c6b4f] pixel-text">DADOS PESSOAIS</div>
            
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-[#d4cfc4]">
                <User size={12} className="text-[#c4a35a]" />
                Nome Completo
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full p-2 bg-[#0a0a0a] border-2 border-t-[#808080] border-l-[#808080] border-r-[#ffffff] border-b-[#ffffff] text-[#d4cfc4] text-sm focus:outline-none focus:border-[#c4a35a]"
                placeholder="Seu nome completo"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-[#d4cfc4]">
                <Mail size={12} className="text-[#c4a35a]" />
                E-mail
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full p-2 bg-[#0a0a0a] border-2 border-t-[#808080] border-l-[#808080] border-r-[#ffffff] border-b-[#ffffff] text-[#d4cfc4] text-sm focus:outline-none focus:border-[#c4a35a]"
                placeholder="seu@email.com"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-[#d4cfc4]">
                <Phone size={12} className="text-[#c4a35a]" />
                WhatsApp
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full p-2 bg-[#0a0a0a] border-2 border-t-[#808080] border-l-[#808080] border-r-[#ffffff] border-b-[#ffffff] text-[#d4cfc4] text-sm focus:outline-none focus:border-[#c4a35a]"
                placeholder="(00) 00000-0000"
              />
            </div>
          </div>

          {/* Event Info */}
          <div className="space-y-3">
            <div className="text-[10px] text-[#5c6b4f] pixel-text">INFORMAÇÕES DO EVENTO</div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-[#d4cfc4]">
                <Church size={12} className="text-[#c4a35a]" />
                Igreja
              </label>
              <input
                type="text"
                required
                value={formData.church}
                onChange={(e) => setFormData(prev => ({ ...prev, church: e.target.value }))}
                className="w-full p-2 bg-[#0a0a0a] border-2 border-t-[#808080] border-l-[#808080] border-r-[#ffffff] border-b-[#ffffff] text-[#d4cfc4] text-sm focus:outline-none focus:border-[#c4a35a]"
                placeholder="Nome da sua igreja"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-[#d4cfc4]">
                <Shirt size={12} className="text-[#c4a35a]" />
                Tamanho da Camisa
              </label>
              <select
                required
                value={formData.size}
                onChange={(e) => setFormData(prev => ({ ...prev, size: e.target.value }))}
                className="w-full p-2 bg-[#0a0a0a] border-2 border-t-[#808080] border-l-[#808080] border-r-[#ffffff] border-b-[#ffffff] text-[#d4cfc4] text-sm focus:outline-none"
              >
                <option value="">Selecione...</option>
                <option value="PP">PP</option>
                <option value="P">P</option>
                <option value="M">M</option>
                <option value="G">G</option>
                <option value="GG">GG</option>
                <option value="XG">XG</option>
                <option value="2XG">2XG</option>
                <option value="3XG">3XG</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-[#d4cfc4]">Dias de Participação</label>
              <div className="flex gap-2">
                {[
                  { id: "19", label: "19/Set (Sáb)" },
                  { id: "20", label: "20/Set (Dom)" }
                ].map(day => (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => toggleDay(day.id)}
                    className={`flex-1 p-2 text-xs border-2 transition-colors ${
                      formData.days.includes(day.id)
                        ? "bg-[#c4a35a] text-[#1a2e23] border-[#e8d090]"
                        : "bg-[#2a3d32] text-[#d4cfc4] border-[#3d5244] hover:border-[#c4a35a]"
                    }`}
                  >
                    {formData.days.includes(day.id) && "✓ "}
                    {day.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-[#3d5244]">
          <div className="flex items-center justify-between">
            <div className="text-xs text-[#5c6b4f]">
              📍 AD Ministério Madureira - Vicentinópolis/GO
            </div>
            <RetroButton type="submit" variant="gold" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="inline-block animate-spin mr-2">⏳</span>
                  Enviando...
                </>
              ) : (
                <>
                  <CheckCircle size={14} className="inline mr-1" />
                  Confirmar Presença
                </>
              )}
            </RetroButton>
          </div>
        </div>
      </form>

      {/* Loading Progress */}
      {isLoading && (
        <div className="mt-4">
          <div className="text-[10px] text-[#5c6b4f] mb-1">Enviando inscrição...</div>
          <div className="retro-progress">
            <div className="retro-progress-bar retro-progress-gold animate-pulse" style={{ width: "60%" }} />
          </div>
        </div>
      )}
    </Win2kWindow>
  )
}
