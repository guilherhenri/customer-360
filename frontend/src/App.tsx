import './App.css'

import { Header } from './components/header'
import { Route, Routes } from 'react-router-dom'
import { CustomersPage } from './pages/customers'
import { CustomerProfilerPage } from './pages/customer-profile'

export function App() {
  return (
    <>
      <Header />

      <main className="main">
        <Routes>
          <Route path="/" element={<CustomersPage />} />
          <Route
            path="/customers/:id/profile"
            element={<CustomerProfilerPage />}
          />
        </Routes>
      </main>
    </>
  )
}
