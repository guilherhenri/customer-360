import { Request, Response } from 'express'
import { getAggregatedCustomerData } from '../services/data-unification-service.js'

export const getCustomerDataFromSources = async (
  req: Request,
  res: Response,
) => {
  const email = req.query.email as string

  if (!email) {
    return res.status(400).json({ error: 'Email is required' })
  }

  try {
    const data = await getAggregatedCustomerData(email)

    if (data.length === 0) {
      return res
        .status(404)
        .json({ message: 'Customer not found in any source' })
    }

    res.status(200).json(data)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch customer data' })
  }
}
