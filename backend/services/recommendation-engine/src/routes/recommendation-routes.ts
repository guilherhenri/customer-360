import { Router } from 'express';
import { generateCustomerRecommendations } from '../controllers/recommendation-controller.js';

const router = Router();

router.get('/customer/:id', generateCustomerRecommendations);

export default router;