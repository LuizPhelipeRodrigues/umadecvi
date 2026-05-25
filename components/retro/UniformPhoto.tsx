"use client"

import { Shirt, Star, Globe, Crown } from "lucide-react"
import { Win2kWindow } from "./Win2kWindow"
import { RetroButton } from "./RetroButton"

export function UniformPhoto() {
  return (
    <Win2kWindow title="👕 Uniforme Oficial - Geração Eleita 2026" titlebarColor="gold">
      <div className="grid md:grid-cols-2 gap-4">
        {/* Main Uniform Display */}
        <div className="space-y-3">
          <div className="win2k-inset p-4 flex items-center justify-center bg-gradient-to-b from-[#0a0a0a] to-[#1a2e23]">
            <div className="relative">
              {/* T-shirt illustration */}
              <div className="w-48 h-56 bg-[#1a2e23] relative rounded-sm" style={{
                clipPath: "polygon(20% 0%, 80% 0%, 100% 15%, 100% 100%, 0% 100%, 0% 15%)"
              }}>
                {/* Collar */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-6 bg-[#0f1d15] rounded-b-full" />
                
                {/* Front Design */}
                <div className="absolute inset-4 top-10 flex flex-col items-center justify-center text-center">
                  <div className="text-[#c4a35a] pixel-text text-[8px] mb-1">UMADCEVI</div>
                  <div className="text-[#c4a35a] font-bold text-xl tracking-wider">GERAÇÃO</div>
                  <div className="text-[#d4cfc4] italic text-2xl font-serif">Eleita</div>
                  <div className="mt-2 text-[#5c6b4f] text-[6px] leading-tight px-2">
                    Vós, porém, sois<br/>geração eleita
                  </div>
                  <div className="mt-1 border border-[#c4a35a] px-2 py-0.5 text-[6px] text-[#c4a35a]">
                    1 PEDRO 2:9
                  </div>
                </div>

                {/* Decorative elements */}
                <Crown size={12} className="absolute top-8 left-4 text-[#c4a35a]" />
                <Globe size={10} className="absolute bottom-4 right-4 text-[#5c6b4f]" />
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <RetroButton variant="gold" className="flex-1 text-xs">
              <Shirt size={12} className="inline mr-1" />
              Frente
            </RetroButton>
            <RetroButton className="flex-1 text-xs">
              <Shirt size={12} className="inline mr-1" />
              Costas
            </RetroButton>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3">
          <div className="win2k-inset p-3">
            <div className="text-[10px] text-[#5c6b4f] mb-2 pixel-text">DETALHES</div>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Star size={10} className="text-[#c4a35a]" />
                <span className="text-[#d4cfc4]">Cor: Verde Escuro</span>
              </div>
              <div className="flex items-center gap-2">
                <Star size={10} className="text-[#c4a35a]" />
                <span className="text-[#d4cfc4]">Material: Algodão Premium</span>
              </div>
              <div className="flex items-center gap-2">
                <Star size={10} className="text-[#c4a35a]" />
                <span className="text-[#d4cfc4]">Estampa: Serigrafia Dourada</span>
              </div>
            </div>
          </div>

          <div className="win2k-inset p-3">
            <div className="text-[10px] text-[#5c6b4f] mb-2 pixel-text">TAMANHOS</div>
            <div className="grid grid-cols-4 gap-1">
              {["PP", "P", "M", "G", "GG", "XG", "2XG", "3XG"].map(size => (
                <div
                  key={size}
                  className="text-center p-1 bg-[#2a3d32] border border-[#3d5244] text-[10px] text-[#d4cfc4] hover:bg-[#c4a35a] hover:text-[#1a2e23] cursor-pointer transition-colors"
                >
                  {size}
                </div>
              ))}
            </div>
          </div>

          <div className="win2k-inset p-3">
            <div className="text-[10px] text-[#5c6b4f] mb-2 pixel-text">PALETA DE CORES</div>
            <div className="flex gap-2">
              <div className="w-8 h-8 bg-[#1a2e23] border-2 border-[#3d5244]" title="Verde Escuro" />
              <div className="w-8 h-8 bg-[#5c6b4f] border-2 border-[#3d5244]" title="Oliva" />
              <div className="w-8 h-8 bg-[#c4a35a] border-2 border-[#3d5244]" title="Dourado" />
              <div className="w-8 h-8 bg-[#d4cfc4] border-2 border-[#3d5244]" title="Creme" />
            </div>
          </div>

          <div className="bg-[#c4a35a]/20 border border-[#c4a35a] p-2 text-center">
            <div className="text-[#c4a35a] font-bold text-sm">R$ 49,90</div>
            <div className="text-[10px] text-[#5c6b4f]">Incluso na inscrição</div>
          </div>
        </div>
      </div>

      <div className="mt-3 p-2 bg-[#2a3d32] text-center">
        <span className="text-[10px] text-[#5c6b4f]">
          ★ ESCOLHIDOS ○ SEPARADOS ♛ CONSAGRADOS ⊕ ENVIADOS ✦ PARA SUA GLÓRIA
        </span>
      </div>
    </Win2kWindow>
  )
}
