import { Router } from 'express'
import {
  createUnifiedProfile,
  getAllCustomers,
  getCustomerProfile,
} from '../controllers/customer-controller.js'

const router = Router()

router.get('/', getAllCustomers)
router.get('/:id/profile', getCustomerProfile)
router.post('/unify', createUnifiedProfile)

export default router
