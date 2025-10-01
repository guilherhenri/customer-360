import { pool } from '../database/connection.js'
import { UnifiedCustomer } from '../../../../shared/types/customer.js'

export const customerRepository = {
  async findAll(
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: UnifiedCustomer[]
    pagination: {
      page: number
      limit: number
      total: number
      totalPages: number
    }
  }> {
    try {
      const offset = (page - 1) * limit

      const dataQuery = `
      SELECT * FROM customers 
      ORDER BY created_at DESC
      LIMIT $1 OFFSET $2
    `

      const countQuery = 'SELECT COUNT(*) FROM customers'

      const [dataResult, countResult] = await Promise.all([
        pool.query(dataQuery, [limit, offset]),
        pool.query(countQuery),
      ])

      const total = parseInt(countResult.rows[0].count)
      const totalPages = Math.ceil(total / limit)

      return {
        data: dataResult.rows as UnifiedCustomer[],
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
      }
    } catch (error) {
      throw error
    }
  },
  async findById(id: string): Promise<UnifiedCustomer | null> {
    const query = 'SELECT * FROM customers WHERE id = $1'

    try {
      const result = await pool.query(query, [id])
      if (result.rows.length === 0) {
        return null
      }

      return result.rows[0] as UnifiedCustomer
    } catch (error) {
      throw error
    }
  },

  async findByEmail(email: string): Promise<UnifiedCustomer | null> {
    const query = 'SELECT * FROM customers WHERE email = $1'

    try {
      const result = await pool.query(query, [email])

      if (result.rows.length === 0) {
        return null
      }

      return result.rows[0] as UnifiedCustomer
    } catch (error) {
      throw error
    }
  },
  async create(
    customerData: Omit<UnifiedCustomer, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<UnifiedCustomer> {
    const { email, name, cpf, profiles } = customerData

    const query = `
      INSERT INTO customers (email, name, cpf, profiles) 
      VALUES ($1, $2, $3, $4) 
      RETURNING *
    `

    try {
      const result = await pool.query(query, [
        email,
        name,
        cpf,
        JSON.stringify(profiles || {}),
      ])

      return result.rows[0] as UnifiedCustomer
    } catch (error) {
      throw error
    }
  },
}
