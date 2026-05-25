"use client"

import { useState } from "react"
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from "lucide-react"
import { Win2kWindow } from "./Win2kWindow"
import { RetroButton } from "./RetroButton"

interface Track {
  id: number
  title: string
  artist: string
  duration: string
}

const playlist: Track[] = [
  { id: 1, title: "Geração Eleita", artist: "Ministério Jovem", duration: "4:32" },
  { id: 2, title: "Escolhidos Para Um Propósito", artist: "UMADCEVI", duration: "5:18" },
  { id: 3, title: "Separados Para Brilhar", artist: "Adoradores", duration: "3:45" },
  { id: 4, title: "Das Trevas Para a Luz", artist: "Geração de Adoradores", duration: "4:56" },
  { id: 5, title: "Consagrados ao Senhor", artist: "Ministério Jovem", duration: "6:12" },
  { id: 6, title: "Enviados Para o Mundo", artist: "UMADCEVI Worship", duration: "4:28" },
  { id: 7, title: "Nação Santa", artist: "Jovens AD", duration: "5:03" },
  { id: 8, title: "Para Sua Glória", artist: "Ministério Jovem", duration: "4:15" },
]

export function Playlist() {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(playlist[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(75)

  const playTrack = (track: Track) => {
    setCurrentTrack(track)
    setIsPlaying(true)
  }

  const nextTrack = () => {
    if (!currentTrack) return
    const index = playlist.findIndex(t => t.id === currentTrack.id)
    const next = playlist[(index + 1) % playlist.length]
    playTrack(next)
  }

  const prevTrack = () => {
    if (!currentTrack) return
    const index = playlist.findIndex(t => t.id === currentTrack.id)
    const prev = playlist[(index - 1 + playlist.length) % playlist.length]
    playTrack(prev)
  }

  return (
    <Win2kWindow title="🎵 Winamp - Playlist Geração Eleita" titlebarColor="green">
      {/* Player Visualization */}
      <div className="bg-[#0a0a0a] p-3 mb-3 border-2 border-[#3d5244]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex gap-1">
            {[...Array(16)].map((_, i) => (
              <div
                key={i}
                className="w-2 bg-gradient-to-t from-[#3d7a1e] via-[#c4a35a] to-[#c4a35a]"
                style={{
                  height: isPlaying ? `${Math.random() * 24 + 8}px` : "8px",
                  transition: "height 0.1s"
                }}
              />
            ))}
          </div>
          <div className="text-[#00ff00] font-mono text-xs">
            {isPlaying ? "▶ PLAYING" : "■ STOPPED"}
          </div>
        </div>

        <div className="overflow-hidden bg-[#000]">
          <div className={`text-[#c4a35a] pixel-text text-[10px] whitespace-nowrap ${isPlaying ? "marquee" : ""}`}>
            ★ {currentTrack?.title} - {currentTrack?.artist} ★ GERAÇÃO ELEITA 2026 ★ 1 PEDRO 2:9 ★
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-2 mb-3 p-2 bg-[#2a3d32]">
        <RetroButton onClick={prevTrack}>
          <SkipBack size={14} />
        </RetroButton>
        <RetroButton variant="gold" onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </RetroButton>
        <RetroButton onClick={nextTrack}>
          <SkipForward size={14} />
        </RetroButton>
        <div className="flex items-center gap-2 ml-4">
          <Volume2 size={14} className="text-[#5c6b4f]" />
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-20 h-2 accent-[#c4a35a]"
          />
        </div>
      </div>

      {/* Playlist */}
      <div className="win2k-inset max-h-48 overflow-y-auto">
        <table className="w-full text-xs retro-table">
          <thead className="bg-[#2a3d32] sticky top-0">
            <tr className="text-left">
              <th className="p-1 text-[#5c6b4f] w-6">#</th>
              <th className="p-1 text-[#5c6b4f]">Título</th>
              <th className="p-1 text-[#5c6b4f]">Artista</th>
              <th className="p-1 text-[#5c6b4f] text-right">⏱</th>
            </tr>
          </thead>
          <tbody>
            {playlist.map((track, index) => (
              <tr
                key={track.id}
                onClick={() => playTrack(track)}
                className={`cursor-pointer ${
                  currentTrack?.id === track.id 
                    ? "bg-[#c4a35a] text-[#1a2e23]" 
                    : "text-[#d4cfc4] hover:bg-[#3d5244]"
                }`}
              >
                <td className="p-1">
                  {currentTrack?.id === track.id && isPlaying ? (
                    <Music size={10} className="animate-pulse" />
                  ) : (
                    index + 1
                  )}
                </td>
                <td className="p-1 font-medium">{track.title}</td>
                <td className="p-1 opacity-80">{track.artist}</td>
                <td className="p-1 text-right font-mono">{track.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-2 text-center text-[10px] text-[#5c6b4f]">
        Total: {playlist.length} músicas | UMADCEVI Player v2.026
      </div>
    </Win2kWindow>
  )
}
