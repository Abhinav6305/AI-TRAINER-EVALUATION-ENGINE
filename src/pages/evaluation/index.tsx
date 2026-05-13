import { useEffect, useMemo, useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Wifi } from 'lucide-react'
import { useAuth } from '@/contexts/auth-context'
import { useEvaluationStore } from '@/stores/evaluation-store'
import { useMeeting } from '@/hooks/use-meeting'
import { MeetingControls } from '@/components/meeting/MeetingControls'
import { ParticipantTile } from '@/components/meeting/ParticipantTile'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { toast } from 'sonner'

const VideoView = ({ stream, isLocal = false }: { stream: MediaStream | null; isLocal?: boolean }) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
    }
  }, [stream])
  return stream ? (
    <video
      ref={videoRef}
      className="h-full w-full object-cover"
      autoPlay
      playsInline
      muted={isLocal}
    />
  ) : null
}

export default function EvaluationPage() {
  const { sessionId: routeSessionId } = useParams()
  const navigate = useNavigate()
  const { user, token } = useAuth()
  const [meetingId] = useState(routeSessionId ?? `visionix-${Date.now()}`)
  const meeting = useMeeting({
    sessionId: meetingId,
    userId: user?.id ?? `guest-${Date.now()}`,
    name: user?.name ?? 'Guest Trainer',
    avatar: user?.avatar,
    token,
  })
  const liveData = useEvaluationStore((state) => state.liveData)
  const aiState = useEvaluationStore((state) => state.aiState)
  const [hasMounted, setHasMounted] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [liveData?.chatMessages])

  useEffect(() => {
    if (!routeSessionId) {
      navigate(`/evaluation/${meetingId}`, { replace: true })
    }
    setHasMounted(true)
  }, [meetingId, navigate, routeSessionId])

  useEffect(() => {
    if (meeting.error) {
      toast.error(meeting.error)
    }
  }, [meeting.error])

  const participantTiles = useMemo(() => {
    const remote = meeting.participants.map((participant) => (
      <ParticipantTile key={participant.socketId} participant={participant} />
    ))
    return [
      <ParticipantTile
        key="local"
        participant={{
          socketId: 'local',
          stream: meeting.localStream ?? new MediaStream(),
          name: 'You',
          isSpeaking: meeting.audioLevel > 0.15,
          isScreenShare: meeting.isScreenSharing,
        }}
        isLocal
      />,
      ...remote,
    ]
  }, [meeting.audioLevel, meeting.isScreenSharing, meeting.localStream, meeting.participants])

  const confidence = Math.round(liveData?.currentConfidence ?? 0)
  const engagement = Math.round(liveData?.currentEngagement ?? 0)
  const pace = Math.round(liveData?.currentPace ?? 0)
  const communication = Math.round(liveData?.currentCommunication ?? 0)
  const bodyLanguage = Math.round(liveData?.currentBodyLanguage ?? 0)

  if (!hasMounted) return null

  return (
    <div className="min-h-screen bg-[#06070F] text-slate-100">
      <div className="relative isolate overflow-hidden bg-slate-950/90 pb-10">
        <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_45%)] blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/70">Visionix Evaluation Engine</p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Live trainer meeting</h1>
                <p className="mt-2 max-w-2xl text-sm text-slate-400">
                  Real-time peer-to-peer training sessions with AI assistance, live transcript capture, screen sharing, and premium evaluation analytics.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-4 shadow-xl">
                <p className="text-xs uppercase text-slate-400">Meeting room</p>
                <p className="mt-2 text-lg font-medium text-white">{meeting.sessionId}</p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-slate-900/90 px-3 py-2 text-sm text-slate-300">
                  <Wifi className="h-4 w-4 text-emerald-400" /> <span>Ready to connect</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!meeting.isMeetingStarted ? (
            <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
              <Card className="glass rounded-[2rem] border-white/10 p-6">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-semibold">Session setup</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                      <p className="text-sm text-slate-400">Live camera preview</p>
                      <div className="mt-4 aspect-video overflow-hidden rounded-3xl bg-slate-900/70">
                        {meeting.localStream ? (
                          <VideoView stream={meeting.localStream} isLocal />
                        ) : (
                          <div className="flex h-full items-center justify-center text-slate-500">
                            Camera preview will appear here
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                      <p className="text-sm text-slate-400">Permissions</p>
                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between rounded-2xl bg-slate-900/70 px-4 py-3">
                          <span>Camera</span>
                          <Badge variant={meeting.permissionState.camera === 'granted' ? 'secondary' : 'outline'}>
                            {meeting.permissionState.camera === 'granted' ? 'Granted' : meeting.permissionState.camera === 'denied' ? 'Denied' : 'Pending'}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between rounded-2xl bg-slate-900/70 px-4 py-3">
                          <span>Microphone</span>
                          <Badge variant={meeting.permissionState.microphone === 'granted' ? 'secondary' : 'outline'}>
                            {meeting.permissionState.microphone === 'granted' ? 'Granted' : meeting.permissionState.microphone === 'denied' ? 'Denied' : 'Pending'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                      <h2 className="text-sm font-medium text-slate-300">Live mic meter</h2>
                      <div className="mt-4 h-4 overflow-hidden rounded-full bg-slate-900/80">
                        <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300 transition-all" style={{ width: `${meeting.audioLevel * 100}%` }} />
                      </div>
                      <p className="mt-3 text-sm text-slate-400">{meeting.audioLevel > 0.15 ? 'Speaking' : 'Silent'}</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                      <h2 className="text-sm font-medium text-slate-300">Ready status</h2>
                      <div className="mt-4 space-y-3 text-sm text-slate-400">
                        <p>{meeting.isMicMuted ? 'Microphone muted' : 'Microphone live'}</p>
                        <p>{meeting.isCameraOff ? 'Camera off' : 'Camera live'}</p>
                        <p>{meeting.isScreenSharing ? 'Screen share is active' : 'Ready to share your screen'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Meeting link</p>
                      <p className="font-mono text-sm text-white">{window.location.href}</p>
                    </div>
                    <Button onClick={meeting.startMeeting} className="rounded-full px-6 py-3" disabled={meeting.isLoading}>
                      {meeting.isLoading ? 'Starting...' : 'Start session'}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass rounded-[2rem] border-white/10 p-6">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-semibold">AI readiness</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="rounded-3xl bg-slate-900/70 p-5">
                    <h3 className="text-sm font-semibold text-slate-200">Live transcript</h3>
                    <p className="mt-3 text-sm text-slate-400">Once your evaluation begins, Visionix will create a live transcript and deliver actionable coaching signals.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/70 p-5">
                    <h3 className="text-sm font-semibold text-slate-200">Confidence analytics</h3>
                    <p className="mt-3 text-sm text-slate-400">Real-time confidence, engagement and pacing metrics will update as the session progresses.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
                <div className="space-y-6">
                  <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-4 shadow-xl">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">Meeting live</p>
                        <h2 className="text-2xl font-semibold text-white">Trainer Room</h2>
                        <p className="mt-2 text-sm text-slate-400">Session ID: {meeting.sessionId}</p>
                      </div>
                      <div className="inline-flex items-center gap-3 rounded-full bg-slate-900/90 px-4 py-2 text-sm text-slate-300">
                        <Clock className="h-4 w-4 text-cyan-300" />
                        <span>Live meeting</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
                    <Card className="glass rounded-[2rem] border-white/10 p-4">
                      <CardHeader className="pb-4">
                        <CardTitle className="text-lg font-semibold">Main stage</CardTitle>
                      </CardHeader>
                      <CardContent className="relative overflow-hidden rounded-[2rem] bg-slate-900/80 p-0 flex items-center justify-center min-h-[24rem]">
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-950/90 z-0" />
                        
                        <div className="relative z-10 flex flex-col items-center justify-center w-full">
                          <motion.div
                            animate={{
                              scale: aiState === 'speaking' ? [1, 1.1, 1] : aiState === 'listening' ? [1, 1.02, 1] : 1,
                              opacity: aiState === 'thinking' ? [0.6, 1, 0.6] : 1,
                              boxShadow: aiState === 'speaking' 
                                ? ['0 0 40px rgba(6,182,212,0.6)', '0 0 80px rgba(6,182,212,0.8)', '0 0 40px rgba(6,182,212,0.6)'] 
                                : '0 0 30px rgba(6,182,212,0.3)'
                            }}
                            transition={{
                              duration: aiState === 'speaking' ? 1.5 : 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center mb-8"
                          >
                            <div className="w-24 h-24 rounded-full bg-slate-900/40 backdrop-blur-sm flex items-center justify-center">
                              {aiState === 'speaking' && (
                                <div className="flex gap-1">
                                  <motion.div animate={{ height: [10, 24, 10] }} transition={{ duration: 0.5, repeat: Infinity }} className="w-1.5 bg-cyan-300 rounded-full" />
                                  <motion.div animate={{ height: [10, 32, 10] }} transition={{ duration: 0.7, repeat: Infinity }} className="w-1.5 bg-cyan-300 rounded-full" />
                                  <motion.div animate={{ height: [10, 16, 10] }} transition={{ duration: 0.4, repeat: Infinity }} className="w-1.5 bg-cyan-300 rounded-full" />
                                </div>
                              )}
                            </div>
                          </motion.div>
                          
                          <div className="text-center">
                            <h3 className="text-xl font-medium text-white mb-2">Visionix AI Evaluator</h3>
                            <div className="flex items-center justify-center gap-2 text-cyan-400">
                              <span className="relative flex h-3 w-3">
                                {aiState !== 'waiting' && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>}
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                              </span>
                              <span className="text-sm font-medium uppercase tracking-widest">
                                {aiState === 'waiting' && 'Ready'}
                                {aiState === 'listening' && 'AI Listening...'}
                                {aiState === 'thinking' && 'AI Analyzing...'}
                                {aiState === 'speaking' && 'AI Responding...'}
                                {aiState === 'evaluating' && 'AI Evaluating...'}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Smaller local video PiP */}
                        <div className="absolute bottom-4 right-4 w-48 aspect-video rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl z-20 bg-slate-900">
                          {meeting.localStream ? (
                            <VideoView stream={meeting.localStream} isLocal />
                          ) : (
                            <div className="flex h-full items-center justify-center text-slate-500 text-xs">
                              Camera off
                            </div>
                          )}
                          <div className="absolute bottom-2 left-2 rounded-lg bg-slate-950/80 px-2 py-1 text-xs text-white">
                            You
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="space-y-4">
                      <Card className="glass rounded-[2rem] border-white/10 p-4">
                        <CardHeader className="pb-4">
                          <CardTitle className="text-lg font-semibold">Live metrics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <div className="flex items-center justify-between text-sm text-slate-300">
                              <span>Confidence</span>
                              <span className="font-semibold text-white">{confidence}%</span>
                            </div>
                            <Progress value={confidence} className="h-3 rounded-full" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between text-sm text-slate-300">
                              <span>Engagement</span>
                              <span className="font-semibold text-white">{engagement}%</span>
                            </div>
                            <Progress value={engagement} className="h-3 rounded-full" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between text-sm text-slate-300">
                              <span>Pacing</span>
                              <span className="font-semibold text-white">{pace} WPM</span>
                            </div>
                            <Progress value={Math.min(100, (pace / 170) * 100)} className="h-3 rounded-full" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between text-sm text-slate-300">
                              <span>Communication</span>
                              <span className="font-semibold text-white">{communication}%</span>
                            </div>
                            <Progress value={communication} className="h-3 rounded-full" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between text-sm text-slate-300">
                              <span>Body Language</span>
                              <span className="font-semibold text-white">{bodyLanguage}%</span>
                            </div>
                            <Progress value={bodyLanguage} className="h-3 rounded-full" />
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="glass rounded-[2rem] border-white/10 p-4">
                        <CardHeader className="pb-4">
                          <CardTitle className="text-lg font-semibold">Participants</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-sm text-slate-400">Live peer connections in the room.</p>
                          <div className="grid gap-3">{participantTiles.slice(0, 4)}</div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>

                <aside className="space-y-6">
                  {isChatOpen ? (
                    <Card className="glass rounded-[2rem] border-white/10 p-4 h-[34rem] flex flex-col">
                      <CardHeader className="pb-4 shrink-0">
                        <CardTitle className="text-lg font-semibold">AI Host Chat</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 overflow-y-auto space-y-4 pr-2">
                        {(liveData?.chatMessages ?? []).map((msg) => (
                          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs text-slate-400">{msg.name}</span>
                            </div>
                            <div className={`rounded-2xl px-4 py-2 text-sm ${msg.sender === 'user' ? 'bg-cyan-600 text-white' : 'bg-slate-800/80 text-slate-200'}`}>
                              {msg.message}
                            </div>
                          </div>
                        ))}
                        <div ref={chatEndRef} />
                        {!liveData?.chatMessages?.length && (
                          <p className="text-sm text-slate-500 text-center mt-10">Ask the AI Host for feedback or tips!</p>
                        )}
                      </CardContent>
                      <div className="pt-4 shrink-0">
                        <form
                          onSubmit={(e) => {
                            e.preventDefault()
                            if (chatInput.trim()) {
                              meeting.sendMessage(chatInput)
                              setChatInput('')
                            }
                          }}
                          className="flex items-center gap-2"
                        >
                          <input
                            type="text"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          />
                          <Button type="submit" size="sm" className="rounded-full px-4" disabled={!chatInput.trim()}>
                            Send
                          </Button>
                        </form>
                      </div>
                    </Card>
                  ) : (
                    <>
                      <Card className="glass rounded-[2rem] border-white/10 p-4">
                        <CardHeader className="pb-4">
                          <CardTitle className="text-lg font-semibold">AI insights</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 max-h-[16rem] overflow-y-auto pr-2">
                          {(liveData?.realtimeInsights ?? []).slice(-5).reverse().map((item) => (
                            <div key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
                              <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
                                <span>{item.title}</span>
                                <Badge variant="secondary">{item.confidence}%</Badge>
                              </div>
                              <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                            </div>
                          ))}
                          {!liveData?.realtimeInsights?.length ? (
                            <p className="text-sm text-slate-500">Insights will appear as the evaluation progresses.</p>
                          ) : null}
                        </CardContent>
                      </Card>

                      <Card className="glass rounded-[2rem] border-white/10 p-4">
                        <CardHeader className="pb-4">
                          <CardTitle className="text-lg font-semibold">Live transcript</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 max-h-[16rem] overflow-y-auto pr-2">
                          {(liveData?.realtimeTranscript ?? []).slice(-6).reverse().map((entry) => (
                            <div key={entry.id} className="rounded-3xl bg-slate-900/70 p-4 text-sm text-slate-300">
                              <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.25em] text-slate-500">
                                <span>{entry.speaker}</span>
                                <span>{entry.confidence ? `${entry.confidence}%` : ''}</span>
                              </div>
                              <p className="mt-2">{entry.text}</p>
                            </div>
                          ))}
                          {!liveData?.realtimeTranscript?.length ? (
                            <p className="text-sm text-slate-500">Transcript will populate as audio is processed.</p>
                          ) : null}
                        </CardContent>
                      </Card>
                    </>
                  )}
                </aside>
              </div>

              <MeetingControls
                isMicMuted={meeting.isMicMuted}
                isCameraOff={meeting.isCameraOff}
                isScreenSharing={meeting.isScreenSharing}
                isRecording={false}
                onToggleMic={meeting.toggleMic}
                onToggleCamera={meeting.toggleCamera}
                onToggleScreenShare={meeting.toggleScreenShare}
                onLeave={() => {
                  meeting.leaveMeeting()
                  navigate('/dashboard')
                }}
                onRecord={() => toast('Recording feature is active in evaluation mode.')}
                onOpenChat={() => setIsChatOpen(!isChatOpen)}
                onOpenSettings={() => toast('Open settings to customize your meeting.')}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
