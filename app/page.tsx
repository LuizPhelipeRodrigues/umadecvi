"use client"

import { useState, useEffect } from "react"
import { Globe, Star, Crown, Flame, Monitor, Mail, Phone, MapPin, ChevronDown } from "lucide-react"
import { Win2kWindow } from "@/components/retro/Win2kWindow"
import { RetroButton } from "@/components/retro/RetroButton"
import { CountdownBar } from "@/components/retro/CountdownBar"
import { EventCalendar } from "@/components/retro/EventCalendar"
import { Playlist } from "@/components/retro/Playlist"
import { PhotoGallery } from "@/components/retro/PhotoGallery"
import { UniformPhoto } from "@/components/retro/UniformPhoto"
import { RSVPForm } from "@/components/retro/RSVPForm"

export default function SinglePage() {
  const [visitorCount, setVisitorCount] = useState(0)
  const [currentTime, setCurrentTime] = useState("")
  const [showWelcome, setShowWelcome] = useState(true)

  useEffect(() => {
    // Simulated visitor count
    const storedCount = localStorage.getItem("visitorCount")
    const count = storedCount ? parseInt(storedCount) + 1 : 1029384
    localStorage.setItem("visitorCount", count.toString())
    setVisitorCount(count)

    // Update time
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("pt-BR"))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const targetDate = new Date("2026-09-19T19:00:00")

  return (
    <div className="min-h-screen bg-[#1a2e23] text-[#d4cfc4]">
      {/* Welcome Dialog */}
      {showWelcome && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <Win2kWindow 
            title="🦁 Bem-vindo ao Site da Geração Eleita!" 
            titlebarColor="gold"
            onClose={() => setShowWelcome(false)}
          >
            <div className="text-center space-y-4 max-w-md">
              <div className="text-6xl">🦁</div>
              <div className="pixel-text text-[#c4a35a] text-lg">GERAÇÃO ELEITA</div>
              <div className="text-sm text-[#d4cfc4]">
                &quot;Vós, porém, sois geração eleita, sacerdócio real, nação santa, povo exclusivo de Deus&quot;
              </div>
              <div className="text-xs text-[#5c6b4f]">— 1 Pedro 2:9</div>
              <div className="win2k-inset p-3 text-xs text-left">
                <div className="text-[#c4a35a] font-bold mb-2">CONGRESSO DE JOVENS UMADCEVI 2026</div>
                <div>📅 19 e 20 de Setembro de 2026</div>
                <div>📍 AD Ministério Madureira - Vicentinópolis/GO</div>
              </div>
              <RetroButton variant="gold" onClick={() => setShowWelcome(false)}>
                <Star size={14} className="inline mr-2" />
                Entrar no Site
              </RetroButton>
              <div className="text-[10px] text-[#5c6b4f]">
                ⚠️ Este site é melhor visualizado com Internet Explorer 6.0
              </div>
            </div>
          </Win2kWindow>
        </div>
      )}

      {/* Retro Desktop */}
      <div className="relative">
        {/* Taskbar */}
        <div className="fixed bottom-0 left-0 right-0 z-40 h-10 bg-gradient-to-r from-[#2a3d32] via-[#3d5244] to-[#2a3d32] border-t-2 border-[#5c6b4f] flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <RetroButton variant="gold" className="h-7 px-3 text-xs flex items-center gap-1">
              <Crown size={12} />
              Início
            </RetroButton>
            <div className="h-6 w-px bg-[#1a2e23]" />
            <div className="flex gap-1">
              <div className="px-2 py-1 bg-[#1a2e23] border border-[#3d5244] text-[10px] text-[#c4a35a]">
                🦁 Geração Eleita
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="visitor-counter text-[10px]">
              {String(visitorCount).padStart(7, "0")}
            </div>
            <div className="text-[#c4a35a] text-xs font-mono bg-[#1a2e23] px-2 py-1 border border-[#3d5244]">
              {currentTime}
            </div>
          </div>
        </div>

        {/* Header Banner */}
        <header className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwZjFkMTUiLz48L3N2Zz4=')] opacity-30" />
          
          <div className="relative pt-8 pb-12 px-4">
            {/* Marquee */}
            <div className="win2k-inset mb-6 py-1 overflow-hidden">
              <div className="marquee whitespace-nowrap text-[#c4a35a] text-xs">
                ★ CONGRESSO DE JOVENS UMADCEVI 2026 ★ GERAÇÃO ELEITA ★ 19 E 20 DE SETEMBRO ★ 
                ASSEMBLEIA DE DEUS MINISTÉRIO MADUREIRA ★ VICENTINÓPOLIS-GO ★ 
                &quot;VÓS, PORÉM, SOIS GERAÇÃO ELEITA&quot; - 1 PEDRO 2:9 ★
              </div>
            </div>

            <div className="max-w-5xl mx-auto text-center">
              {/* Logo Area */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <Globe size={32} className="text-[#c4a35a] spin-slow" />
                <div>
                  <div className="text-[10px] text-[#5c6b4f] tracking-[0.3em]">UMADCEVI • CONGRESSO DE JOVENS • 2026</div>
                </div>
                <Globe size={32} className="text-[#c4a35a] spin-slow" />
              </div>

              {/* Main Title */}
              <h1 className="relative">
                <span className="text-[#c4a35a] text-5xl md:text-7xl font-bold tracking-wider drop-shadow-[0_0_10px_rgba(196,163,90,0.5)]">
                  GERAÇÃO
                </span>
                <br />
                <span className="text-[#d4cfc4] text-6xl md:text-8xl italic font-serif">
                  Eleita
                </span>
              </h1>

              {/* Subtitle */}
              <div className="mt-4 max-w-lg mx-auto">
                <p className="text-sm text-[#8a9880] leading-relaxed">
                  &quot;Vós, porém, sois geração eleita, sacerdócio real, nação santa, 
                  povo exclusivo de Deus, para anunciar as grandezas daquele 
                  que vos chamou das trevas para a sua maravilhosa luz.&quot;
                </p>
                <div className="mt-2 inline-block border border-[#c4a35a] px-3 py-1">
                  <span className="text-[#c4a35a] text-sm font-bold">1 PEDRO 2:9</span>
                </div>
              </div>

              {/* Concept Words */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs">
                <span className="flex items-center gap-1 text-[#c4a35a]">
                  <Star size={12} /> ESCOLHIDOS
                </span>
                <span className="flex items-center gap-1 text-[#5c6b4f]">
                  ○ SEPARADOS
                </span>
                <span className="flex items-center gap-1 text-[#c4a35a]">
                  <Crown size={12} /> CONSAGRADOS
                </span>
                <span className="flex items-center gap-1 text-[#5c6b4f]">
                  <Globe size={12} /> ENVIADOS
                </span>
                <span className="flex items-center gap-1 text-[#c4a35a]">
                  <Flame size={12} /> PARA SUA GLÓRIA
                </span>
              </div>

              {/* Scroll indicator */}
              <div className="mt-8 animate-bounce">
                <ChevronDown size={24} className="mx-auto text-[#c4a35a]" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 pb-20 space-y-6">
          {/* Countdown Section */}
          <Win2kWindow title="⏳ Contagem Regressiva - Loading Evento..." titlebarColor="gold">
            <div className="p-4">
              <CountdownBar 
                targetDate={targetDate} 
                label="CARREGANDO GERAÇÃO ELEITA 2026..." 
              />
              <div className="mt-4 text-center text-xs text-[#5c6b4f]">
                <Monitor size={14} className="inline mr-1" />
                Status: Aguardando 19/09/2026 às 19h00
              </div>
            </div>
          </Win2kWindow>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Calendar */}
            <EventCalendar />

            {/* RSVP Form */}
            <RSVPForm />
          </div>

          {/* Playlist */}
          <Playlist />

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Photo Gallery */}
            <PhotoGallery />

            {/* Uniform */}
            <UniformPhoto />
          </div>

          {/* Footer Info */}
          <Win2kWindow title="📞 Contato & Informações" titlebarColor="green">
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="win2k-inset p-3">
                <div className="text-[#c4a35a] font-bold mb-2 flex items-center gap-2">
                  <MapPin size={14} /> LOCAL
                </div>
                <div className="text-xs space-y-1">
                  <div>Assembleia de Deus</div>
                  <div>Ministério Madureira</div>
                  <div className="text-[#5c6b4f]">Vicentinópolis - GO</div>
                </div>
              </div>
              <div className="win2k-inset p-3">
                <div className="text-[#c4a35a] font-bold mb-2 flex items-center gap-2">
                  <Phone size={14} /> CONTATO
                </div>
                <div className="text-xs space-y-1">
                  <div>(64) 99999-0000</div>
                  <div className="text-[#5c6b4f]">WhatsApp</div>
                </div>
              </div>
              <div className="win2k-inset p-3">
                <div className="text-[#c4a35a] font-bold mb-2 flex items-center gap-2">
                  <Mail size={14} /> E-MAIL
                </div>
                <div className="text-xs space-y-1">
                  <div>contato@umadcevi.com.br</div>
                  <div className="text-[#5c6b4f]">Dúvidas e inscrições</div>
                </div>
              </div>
            </div>
          </Win2kWindow>
        </main>

        {/* Footer */}
        <footer className="bg-[#0f1d15] border-t-4 border-[#c4a35a] py-8 pb-16 text-center">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex items-center justify-center gap-4 mb-4">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-25%20at%2011.30.20-hz7nRyQIzVmg3GBpGA0a9uJFCDFinJ.jpeg" 
                alt="Banner Geração Eleita 2026"
                className="w-16 h-16 object-cover win2k-inset"
              />
              <div className="text-left">
                <div className="text-[#c4a35a] pixel-text text-xs">GERAÇÃO ELEITA</div>
                <div className="text-[#5c6b4f] text-[10px]">UMADCEVI 2026</div>
              </div>
            </div>

            <div className="text-[10px] text-[#5c6b4f] space-y-2">
              <div>★ ESCOLHIDOS ○ SEPARADOS ♛ CONSAGRADOS ⊕ ENVIADOS ✦ PARA SUA GLÓRIA</div>
              <div>
                Este site é melhor visualizado com 
                <span className="text-[#c4a35a]"> Internet Explorer 6.0 </span>
                em resolução 800x600
              </div>
              <div className="flex items-center justify-center gap-4 mt-4">
                <div className="visitor-counter">
                  Visitantes: {String(visitorCount).padStart(7, "0")}
                </div>
                <div className="text-[#c4a35a]">|</div>
                <div>© 2026 UMADCEVI - Todos os direitos reservados</div>
              </div>
              <div className="mt-2">
                <span className="text-[#c4a35a]">✟</span> Desenvolvido com fé e amor para a glória de Deus <span className="text-[#c4a35a]">✟</span>
              </div>
            </div>

            {/* Retro badges */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="px-2 py-1 bg-[#1a2e23] border border-[#3d5244] text-[8px] text-[#c4a35a]">
                HTML 4.0
              </div>
              <div className="px-2 py-1 bg-[#1a2e23] border border-[#3d5244] text-[8px] text-[#c4a35a]">
                CSS 2.0
              </div>
              <div className="px-2 py-1 bg-[#1a2e23] border border-[#3d5244] text-[8px] text-[#c4a35a]">
                JavaScript
              </div>
              <div className="px-2 py-1 bg-[#1a2e23] border border-[#3d5244] text-[8px] text-[#c4a35a]">
                Best Viewed IE6
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
