import express, { type Application, type Request, type Response } from 'express'
import customerRoutes from './routes/customer-routes.js'
import cors from 'cors'

const app: Application = express()
const PORT: number = parseInt(process.env.PORT || '3001', 10)

app.use(cors({ origin: true }))
app.use(express.json())

app.get('/api/health-check', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    service: 'customer-profile-service',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api/customers', customerRoutes)

app.listen(PORT, () => {
  console.log(`🚀 Customer Profile Service running on http://localhost:${PORT}`)
})
