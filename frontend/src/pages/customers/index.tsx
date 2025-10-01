import './customers.css'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { UnifiedCustomer } from '../../types/customer'
import { getAllCustomers } from '../../services/customer-api'
import { Link } from 'react-router-dom'
import { UnifyCustomer } from './components/unify-customer'

const LIMIT_PER_PAGE = 10

export function CustomersPage() {
  const [customers, setCustomer] = useState<UnifiedCustomer[]>([])
  const [paginationData, setPaginationData] = useState<{
    total: number
    totalPages: number
  }>({
    total: 0,
    totalPages: 0,
  })
  const [page, setPage] = useState<number>(1)

  const loadCustomer = useCallback(async () => {
    const response = await getAllCustomers(page)

    setCustomer(response.data)
    setPaginationData({
      total: response.pagination.total,
      totalPages: response.pagination.totalPages,
    })
  }, [page])

  const [initCurrentPage, endCurrentPage]: [number, number] = useMemo(() => {
    const init = (page - 1) * LIMIT_PER_PAGE + 1
    const end =
      page * LIMIT_PER_PAGE > paginationData.total
        ? paginationData.total
        : page * LIMIT_PER_PAGE

    return [init, end]
  }, [page, paginationData])

  function handleResetLoad() {
    setPage(1)
    loadCustomer()
  }

  useEffect(() => {
    loadCustomer()
  }, [loadCustomer])

  return (
    <div className="customers">
      <div className="customers__header">
        <div className="header__infos">
          <h1 className="header__title">Clientes</h1>
          <p className="header__description">
            Lista completa de clientes cadastrados
          </p>
        </div>

        <UnifyCustomer reset={handleResetLoad} />
      </div>

      <div className="customers__table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>CPF</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>
                  <Link
                    to={`/customers/${customer.id}/profile`}
                    className="customer-link"
                  >
                    <span className="customer-id">{customer.id}</span>
                  </Link>
                </td>
                <td>
                  <Link
                    to={`/customers/${customer.id}/profile`}
                    className="customer-link"
                  >
                    <div className="customer-name">{customer.name}</div>
                    <div className="customer-email">{customer.email}</div>
                  </Link>
                </td>
                <td>
                  <Link
                    to={`/customers/${customer.id}/profile`}
                    className="customer-link"
                  >
                    <span className="customer-cpf">{customer.cpf}</span>
                  </Link>
                </td>
                <td>
                  <Link
                    to={`/customers/${customer.id}/profile`}
                    className="customer-link"
                  >
                    <span className="icon">→</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <div className="pagination-info">
          Mostrando {`${initCurrentPage}-${endCurrentPage}`} de{' '}
          {paginationData.total} clientes
        </div>
        <div className="pagination-buttons">
          <button
            onClick={() => setPage((prev) => --prev)}
            disabled={page === 1}
          >
            ← Anterior
          </button>
          <button
            onClick={() => setPage((prev) => ++prev)}
            disabled={page >= paginationData.totalPages}
          >
            Próxima →
          </button>
        </div>
      </div>
    </div>
  )
}
