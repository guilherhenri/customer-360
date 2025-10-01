import { getCustomerDataFromSources } from 'controllers/integration-controller.js'
import express, { Request, Response, Application } from 'express'

const app: Application = express()
const PORT: number = parseInt(process.env.PORT || '3002', 10)

app.use(express.json())

app.get('/api/health-check', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    service: 'integration-service',
  })
})

app.get('/api/integrations/customer-data', getCustomerDataFromSources)

app.listen(PORT, () => {
  console.log(`🚀 Integration Service running on http://localhost:${PORT}`)
})
