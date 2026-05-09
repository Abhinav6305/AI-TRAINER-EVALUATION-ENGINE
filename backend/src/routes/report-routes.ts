import { Router } from 'express'

export const reportRouter = Router()

reportRouter.get('/', (_req, res) => {
  return res.json({
    items: [
      { id: 'report-1', format: ['pdf', 'csv'], score: 94 },
      { id: 'report-2', format: ['pdf', 'csv'], score: 88 },
    ],
  })
})

reportRouter.post('/:id/share', (req, res) => {
  return res.json({
    reportId: req.params.id,
    shareUrl: `https://aura.example.com/share/${req.params.id}`,
  })
})
