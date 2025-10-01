import { Request, Response } from 'express';
import { getRecommendationsForCustomer } from '../services/recommendation-service.js';

export const generateCustomerRecommendations = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await getRecommendationsForCustomer(id);
    
    res.status(200).json(result);
  } catch (error: any) {
    if (error.message === 'CustomerNotFound') {
      return res.status(404).json({ message: `Customer with ID ${id} not found.` });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
};