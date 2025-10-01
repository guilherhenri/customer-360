import express, { Application, Request, Response } from 'express';
import recommendationRoutes from './routes/recommendation-routes.js';
import cors from 'cors'

const app: Application = express();
const PORT: number = parseInt(process.env.PORT || '3003', 10);

app.use(cors())
app.use(express.json());

app.get('/api/health-check', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', service: 'recommendation-engine' });
});

app.use('/api/recommendations', recommendationRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Recommendation Engine running on http://localhost:${PORT}`);
});