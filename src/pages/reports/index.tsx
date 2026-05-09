import { FileDown, Share2, FileText, ChartLine } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const reports = [
  { id: 'r-001', trainer: 'Sarah Chen', session: 'Product Training Q4', score: 94, summary: 'Strong confidence, high engagement, excellent narrative flow.' },
  { id: 'r-002', trainer: 'Michael Park', session: 'Sales Methodology', score: 88, summary: 'Clear structure with moderate pacing acceleration in last segment.' },
  { id: 'r-003', trainer: 'Emily Rodriguez', session: 'Customer Service Excellence', score: 91, summary: 'Very empathetic delivery with high learner interaction quality.' },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-3xl p-8">
        <h2 className="text-3xl font-bold flex items-center gap-3"><FileText className="w-7 h-7 text-primary" /> AI Reports</h2>
        <p className="text-muted-foreground mt-2">Download and share comprehensive AI-generated evaluation reports.</p>
      </motion.div>

      <div className="grid gap-4">
        {reports.map((report) => (
          <Card key={report.id} className="glass border-border/30">
            <CardHeader>
              <div className="flex flex-wrap gap-3 items-center justify-between">
                <CardTitle className="text-lg">{report.session}</CardTitle>
                <Badge variant="secondary">Score {report.score}/100</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Trainer: {report.trainer}</p>
              <p className="text-sm">{report.summary}</p>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline"><FileDown className="w-4 h-4 mr-2" />Export PDF</Button>
                <Button size="sm" variant="outline"><ChartLine className="w-4 h-4 mr-2" />Export CSV</Button>
                <Button size="sm" variant="outline"><Share2 className="w-4 h-4 mr-2" />Share Link</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
