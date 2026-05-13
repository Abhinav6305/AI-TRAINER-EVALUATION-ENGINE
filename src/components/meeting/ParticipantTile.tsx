import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import type { MeetingParticipant } from '@/types'
import { useEffect, useRef } from 'react'

interface ParticipantTileProps {
  participant: MeetingParticipant
  isLocal?: boolean
}

export function ParticipantTile({ participant, isLocal }: ParticipantTileProps) {
  const { name, stream, isSpeaking, isScreenShare } = participant
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
    }
  }, [stream])

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative overflow-hidden rounded-3xl border transition-all ${isSpeaking ? 'border-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.14)]' : 'border-border/30'} bg-slate-950/80`}
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        autoPlay
        playsInline
        muted={isLocal}
      />

      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-slate-950/70 px-3 py-1 text-xs text-slate-100 shadow-lg">
        <span>{isLocal ? 'You' : name ?? 'Participant'}</span>
        {isScreenShare ? <Badge variant="secondary">Sharing</Badge> : null}
      </div>
    </motion.div>
  )
}
