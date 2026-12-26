import { useState } from 'react'

const START_BILLS = [
  { id: 1, name: 'Rent', amount: 600, on: true },
  { id: 2, name: 'Car insurance', amount: 145, on: true },
  { id: 3, name: 'Internet', amount: 75, on: true },
  { id: 4, name: 'Streaming', amount: 16, on: false },
]
const MAX = 99999

const money = (value) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
// Work in whole cents so adding bills never picks up decimal rounding errors.
const toCents = (value) => Math.round(Math.min(Math.max(Number(value) || 0, 0), MAX) * 100)

export default function PaycheckDemo() {
  const [paycheck, setPaycheck] = useState('1450')
  const [bills, setBills] = useState(START_BILLS)
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')

  const moneyIn = toCents(paycheck)
  const moneyOut = bills.reduce((sum, bill) => (bill.on ? sum + toCents(bill.amount) : sum), 0)
  const left = moneyIn - moneyOut
  const share = moneyIn ? Math.min(moneyOut / moneyIn, 1) : moneyOut ? 1 : 0

  function toggle(id) {
    setBills((list) => list.map((bill) => (bill.id === id ? { ...bill, on: !bill.on } : bill)))
  }

  function add(event) {
    event.preventDefault()
    if (!name.trim() || !toCents(amount)) return
    setBills((list) => [...list, { id: Date.now(), name: name.trim(), amount: toCents(amount) / 100, on: true }])
    setName('')
    setAmount('')
  }

  return (
    <div className="demo tone-mint">
      <div className={`demo-left${left < 0 ? ' demo-left-short' : ''}`} role="status">
        <span>{left < 0 ? 'Short this paycheck' : 'Money left over'}</span>
        <strong>{money(Math.abs(left) / 100)}</strong>
        <div className="demo-bar" aria-hidden="true"><i style={{ transform: `scaleX(${share})` }} /></div>
        <small>{money(moneyIn / 100)} in, {money(moneyOut / 100)} out</small>
      </div>

      <div className="demo-pane">
        <label className="demo-label" htmlFor="demo-paycheck">Your paycheck</label>
        <div className="demo-money">
          <span aria-hidden="true">$</span>
          <input id="demo-paycheck" type="number" inputMode="decimal" min="0" max={MAX} step="any" value={paycheck} onChange={(e) => setPaycheck(e.target.value)} />
        </div>

        <p className="demo-label">Bills before your next payday</p>
        <div className="demo-options" role="group" aria-label="Bills, tap to include or skip">
          {bills.map((bill) => (
            <button key={bill.id} type="button" className="demo-option demo-bill" aria-pressed={bill.on} onClick={() => toggle(bill.id)}>
              <span>{bill.name}</span>
              <strong>{money(bill.amount)}</strong>
            </button>
          ))}
        </div>

        <form className="demo-add" onSubmit={add}>
          <input aria-label="Bill name" placeholder="Add a bill" maxLength={30} value={name} onChange={(e) => setName(e.target.value)} />
          <input aria-label="Bill amount" placeholder="$0" type="number" inputMode="decimal" min="0" max={MAX} step="any" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <button type="submit" className="button button-primary">Add</button>
        </form>
      </div>
    </div>
  )
}
