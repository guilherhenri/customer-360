import { useState } from 'react'
import { unifyCustomer } from '../../../services/customer-api'

export function UnifyCustomer({ reset }: { reset: () => void }) {
  const [email, setEmail] = useState<string>('')

  async function handleUnifyCustomer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    await unifyCustomer(email)

    setEmail('')
    reset()
  }

  return (
    <form onSubmit={handleUnifyCustomer} className="unify-form">
      <input
        type="email"
        className="unify-form__input"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail do cliente"
        required
      />
      <button
        type="submit"
        className="unify-form__button"
        disabled={email === ''}
      >
        Unificar
      </button>
    </form>
  )
}
