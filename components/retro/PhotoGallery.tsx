"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, X, Image as ImageIcon, Maximize2 } from "lucide-react"
import { Win2kWindow } from "./Win2kWindow"
import { RetroButton } from "./RetroButton"

interface Photo {
  id: number
  src: string
  title: string
  date: string
}

const photos: Photo[] = [
  { id: 1, src: "https://placehold.co/400x300/1a2e23/c4a35a?text=Congresso+2025", title: "Congresso 2025", date: "Set 2025" },
  { id: 2, src: "https://placehold.co/400x300/1a2e23/c4a35a?text=Louvor", title: "Ministério de Louvor", date: "Ago 2025" },
  { id: 3, src: "https://placehold.co/400x300/1a2e23/c4a35a?text=Batismo", title: "Batismo nas Águas", date: "Jul 2025" },
  { id: 4, src: "https://placehold.co/400x300/1a2e23/c4a35a?text=Jovens", title: "Reunião de Jovens", date: "Jun 2025" },
  { id: 5, src: "https://placehold.co/400x300/1a2e23/c4a35a?text=Vigilia", title: "Vigília de Oração", date: "Mai 2025" },
  { id: 6, src: "https://placehold.co/400x300/1a2e23/c4a35a?text=Encontro", title: "Encontro Regional", date: "Abr 2025" },
]

export function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openPhoto = (photo: Photo, index: number) => {
    setSelectedPhoto(photo)
    setCurrentIndex(index)
  }

  const nextPhoto = () => {
    const next = (currentIndex + 1) % photos.length
    setCurrentIndex(next)
    setSelectedPhoto(photos[next])
  }

  const prevPhoto = () => {
    const prev = (currentIndex - 1 + photos.length) % photos.length
    setCurrentIndex(prev)
    setSelectedPhoto(photos[prev])
  }

  return (
    <>
      <Win2kWindow title="📷 Galeria de Fotos - UMADCEVI" titlebarColor="green">
        <div className="flex items-center gap-2 mb-3 p-2 bg-[#2a3d32]">
          <ImageIcon size={14} className="text-[#c4a35a]" />
          <span className="text-xs text-[#d4cfc4]">Minhas Imagens</span>
          <span className="text-[10px] text-[#5c6b4f] ml-auto">{photos.length} itens</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              onClick={() => openPhoto(photo, index)}
              className="group relative aspect-square win2k-inset p-1 hover:bg-[#3d5244] transition-colors"
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Maximize2 size={20} className="text-[#c4a35a]" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-[#1a2e23]/90 p-1">
                <div className="text-[8px] text-[#c4a35a] truncate">{photo.title}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-3 p-2 bg-[#2a3d32] text-[10px] text-[#5c6b4f]">
          💡 Clique em uma foto para ampliar | Adicione suas fotos no congresso!
        </div>
      </Win2kWindow>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
          <div className="win2k-window max-w-3xl w-full mx-4">
            <div className="win2k-titlebar win2k-titlebar-gold">
              <span className="text-white text-sm font-bold">
                📷 {selectedPhoto.title} - Visualizador de Imagens
              </span>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="w-5 h-5 bg-[#c4c0b8] border border-t-white border-l-white border-r-[#808080] border-b-[#808080] flex items-center justify-center"
              >
                <X size={10} className="text-black" />
              </button>
            </div>
            <div className="p-3 bg-[#1a2e23]">
              <div className="relative">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="w-full h-auto max-h-[60vh] object-contain win2k-inset p-2"
                />
                <button
                  onClick={prevPhoto}
                  className="absolute left-2 top-1/2 -translate-y-1/2 win2k-button p-2"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextPhoto}
                  className="absolute right-2 top-1/2 -translate-y-1/2 win2k-button p-2"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <div className="text-[#c4a35a] font-bold">{selectedPhoto.title}</div>
                  <div className="text-[#5c6b4f] text-xs">📅 {selectedPhoto.date}</div>
                </div>
                <div className="text-[#5c6b4f] text-xs">
                  {currentIndex + 1} de {photos.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
