import { Request, Response } from 'express'
import {
  findCustomerById,
  unifyCustomerProfile,
  findAllCustomers,
} from 'services/customer-service.js'

export const createUnifiedProfile = async (req: Request, res: Response) => {
  const { email } = req.body

  if (!email) {
    return res.status(400).json({ error: 'Email is required' })
  }

  try {
    const unifiedProfile = await unifyCustomerProfile(email)

    if (!unifiedProfile) {
      return res
        .status(404)
        .json({ message: 'Customer not found in any source system.' })
    }

    res.status(201).json(unifiedProfile)
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : 'Internal server error during profile unification.'

    res.status(500).json({ error: errorMessage })
  }
}

export const getCustomerProfile = async (req: Request, res: Response) => {
  const { id } = req.params

  try {
    const customer = await findCustomerById(id)

    if (!customer) {
      return res
        .status(404)
        .json({ message: `Customer with ID ${id} not found.` })
    }

    res.status(200).json(customer)
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : 'Internal server error while fetching profile.'

    res.status(500).json({ error: errorMessage })
  }
}

export const getAllCustomers = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 10

    if (page < 1) {
      return res.status(400).json({ error: 'Page must be greater than 0' })
    }

    if (limit < 1 || limit > 100) {
      return res.status(400).json({ error: 'Limit must be between 1 and 100' })
    }

    const result = await findAllCustomers(page, limit)

    res.status(200).json(result)
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : 'Internal server error while fetching customers.'

    res.status(500).json({ error: errorMessage })
  }
}
