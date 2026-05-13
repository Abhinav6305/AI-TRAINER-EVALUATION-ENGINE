import { Mic, MicOff, Video, VideoOff, MonitorUp, PhoneOff, Settings2, CircleDot, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface MeetingControlsProps {
  isMicMuted: boolean
  isCameraOff: boolean
  isScreenSharing: boolean
  isRecording: boolean
  onToggleMic: () => void
  onToggleCamera: () => void
  onToggleScreenShare: () => void
  onLeave: () => void
  onRecord: () => void
  onOpenChat: () => void
  onOpenSettings: () => void
}

export function MeetingControls({
  isMicMuted,
  isCameraOff,
  isScreenSharing,
  isRecording,
  onToggleMic,
  onToggleCamera,
  onToggleScreenShare,
  onLeave,
  onRecord,
  onOpenChat,
  onOpenSettings,
}: MeetingControlsProps) {
  return (
    <div className="glass-strong rounded-full border border-border/40 p-3 backdrop-blur-xl shadow-[0_25px_70px_rgba(15,23,42,0.35)] flex flex-wrap items-center justify-center gap-3">
      <Button variant={isMicMuted ? 'outline' : 'default'} size="icon" onClick={onToggleMic} title={isMicMuted ? 'Unmute microphone' : 'Mute microphone'}>
        {isMicMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
      </Button>
      <Button variant={isCameraOff ? 'outline' : 'default'} size="icon" onClick={onToggleCamera} title={isCameraOff ? 'Turn camera on' : 'Turn camera off'}>
        {isCameraOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
      </Button>
      <Button variant={isScreenSharing ? 'secondary' : 'outline'} size="icon" onClick={onToggleScreenShare} title="Toggle screen share">
        <MonitorUp className="w-5 h-5" />
      </Button>
      <Button variant="destructive" className="gap-2 px-5" onClick={onLeave}>
        <PhoneOff className="w-4 h-4" />
        Leave
      </Button>
      <Button variant={isRecording ? 'destructive' : 'outline'} size="icon" onClick={onRecord} title="Toggle recording">
        <CircleDot className="w-5 h-5" />
      </Button>
      <Button variant="outline" size="icon" onClick={onOpenChat} title="Open chat">
        <MessageCircle className="w-5 h-5" />
      </Button>
      <Button variant="outline" size="icon" onClick={onOpenSettings} title="Meeting settings">
        <Settings2 className="w-5 h-5" />
      </Button>
    </div>
  )
}
