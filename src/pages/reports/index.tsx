import { useEffect, useState } from 'react'
import { FileDown, Share2, FileText, ChartLine } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/auth-context'

interface ReportItem {
  id: string
  sessionTitle: string
  trainerName: string
  overallScore: number
  createdAt: string
}

const defaultReports: ReportItem[] = []

export default function ReportsPage() {
  const { token } = useAuth()
  const [reports, setReports] = useState<ReportItem[]>(defaultReports)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadReports = async () => {
      if (!token) {
        setError('Please sign in to view reports.')
        setIsLoading(false)
        return
      }

      try {
        const response = await fetch('/api/reports', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          const data = await response.json().catch(() => null)
          throw new Error(data?.error || 'Failed to load reports')
        }

        const data = await response.json()
        setReports(
          data.reports.map((report: any) => ({
            id: report.id,
            sessionTitle: report.sessionTitle,
            trainerName: report.trainerName,
            overallScore: report.overallScore,
            createdAt: report.createdAt,
          }))
        )
      } catch (fetchError) {
        setError(fetchError instanceof Error ? fetchError.message : 'Unable to load reports')
      } finally {
        setIsLoading(false)
      }
    }

    void loadReports()
  }, [token])

  const downloadReport = async (reportId: string) => {
    if (!token) {
      setError('You need to sign in to download reports.')
      return
    }

    try {
      const response = await fetch(`/api/reports/${reportId}/download`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        const data = await response.json().catch(() => null)
        throw new Error(data?.error || 'Failed to download report')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      const disposition = response.headers.get('Content-Disposition')
      const filenameMatch = disposition?.match(/filename="?(.*)"?/) ?? []
      anchor.download = filenameMatch[1] || `report-${reportId}`
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      window.URL.revokeObjectURL(url)
    } catch (downloadError) {
      console.error(downloadError)
      setError(downloadError instanceof Error ? downloadError.message : 'Download failed')
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-3xl p-8">
        <h2 className="text-3xl font-bold flex items-center gap-3"><FileText className="w-7 h-7 text-primary" /> AI Reports</h2>
        <p className="text-muted-foreground mt-2">Download and share comprehensive AI-generated evaluation reports.</p>
      </motion.div>

      {error && (
        <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-100">
          {error}
        </div>
      )}
      <div className="grid gap-4">
        {isLoading ? (
          <Card className="glass border-border/30 p-8 text-center">
            <p className="text-sm text-muted-foreground">Loading reports...</p>
          </Card>
        ) : reports.length === 0 ? (
          <Card className="glass border-border/30 p-8 text-center">
            <p className="text-sm text-muted-foreground">No reports found yet. Start an evaluation session to generate AI reports.</p>
          </Card>
        ) : (
          reports.map((report) => (
            <Card key={report.id} className="glass border-border/30">
              <CardHeader>
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{report.sessionTitle}</CardTitle>
                    <p className="text-sm text-muted-foreground">Trainer: {report.trainerName}</p>
                  </div>
                  <Badge variant="secondary">Score {report.overallScore}/100</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => void downloadReport(report.id)}>
                    <FileDown className="w-4 h-4 mr-2" /> Download
                  </Button>
                  <Button size="sm" variant="outline" disabled>
                    <ChartLine className="w-4 h-4 mr-2" /> Preview
                  </Button>
                  <Button size="sm" variant="outline" disabled>
                    <Share2 className="w-4 h-4 mr-2" /> Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
