import { useState } from 'react'

const SERVICES = [
  { id: 'fade', name: 'Fade', minutes: 45, price: 35 },
  { id: 'beard', name: 'Beard trim', minutes: 30, price: 20 },
  { id: 'combo', name: 'Cut and beard', minutes: 75, price: 45 },
]
const TIMES = ['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM']
// Sample appointments already on the calendar, by position of the day and time.
const SAMPLE = [
  { day: 0, time: 1, client: 'Taylor G.', service: 'Fade' },
  { day: 0, time: 4, client: 'Morgan L.', service: 'Beard trim' },
  { day: 1, time: 0, client: 'Chris C.', service: 'Cut and beard' },
  { day: 2, time: 3, client: 'Riley H.', service: 'Fade' },
  { day: 3, time: 2, client: 'Robin V.', service: 'Beard trim' },
]

// The next four days the sample shop is open (closed Sundays), starting tomorrow.
function nextOpenDays() {
  const days = []
  const date = new Date()
  while (days.length < 4) {
    date.setDate(date.getDate() + 1)
    if (date.getDay() !== 0) days.push(new Date(date))
  }
  return days
}

const format = (date, options) => date.toLocaleDateString('en-US', options)

export default function BookingDemo() {
  const [days] = useState(nextOpenDays)
  const [view, setView] = useState('client')
  const [serviceId, setServiceId] = useState('fade')
  const [day, setDay] = useState(0)
  const [time, setTime] = useState(null)
  const [bookings, setBookings] = useState(SAMPLE)
  const [receipt, setReceipt] = useState(null)

  const service = SERVICES.find((s) => s.id === serviceId)
  const dayName = format(days[day], { weekday: 'long', month: 'short', day: 'numeric' })
  const isTaken = (t) => bookings.some((b) => b.day === day && b.time === t)
  const agenda = bookings.filter((b) => b.day === day).sort((a, b) => a.time - b.time)

  function book() {
    const booking = { day, time, client: 'You', service: service.name, mine: true }
    setBookings((list) => [...list, booking])
    setReceipt({ ...booking, price: service.price, dayName })
    setTime(null)
  }

  const dayPicker = (
    <div className="demo-days" role="group" aria-label="Day">
      {days.map((date, i) => (
        <button
          key={date.toDateString()}
          type="button"
          className="demo-day"
          aria-pressed={i === day}
          aria-label={format(date, { weekday: 'long', month: 'long', day: 'numeric' })}
          onClick={() => {
            setDay(i)
            setTime(null)
          }}
        >
          <span>{format(date, { weekday: 'short' })}</span>
          <strong>{date.getDate()}</strong>
        </button>
      ))}
    </div>
  )

  return (
    <div className="demo tone-blue">
      <div className="demo-switch" role="group" aria-label="Whose side to show">
        <button type="button" aria-pressed={view === 'client'} onClick={() => setView('client')}>Client</button>
        <button type="button" aria-pressed={view === 'owner'} onClick={() => setView('owner')}>Shop owner</button>
      </div>

      {view === 'owner' ? (
        <div className="demo-pane" key="owner">
          <p className="demo-label">Your calendar</p>
          {dayPicker}
          <ul className="demo-agenda">
            {agenda.map((b) => (
              <li key={b.time} className={b.mine ? 'demo-agenda-mine' : undefined}>
                <strong>{TIMES[b.time]}</strong>
                <span>{b.client} · {b.service}</span>
                {b.mine ? <em>New</em> : null}
              </li>
            ))}
          </ul>
          {agenda.length === 0 ? <p className="demo-hint">Nothing booked yet.</p> : null}
        </div>
      ) : receipt ? (
        <div className="demo-pane demo-receipt" key="receipt">
          <svg className="demo-check" viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="24" />
            <path d="M15 27l8 8 15-17" />
          </svg>
          <h4>You’re booked</h4>
          <p>{receipt.service} on {receipt.dayName} at {TIMES[receipt.time]}</p>
          <p className="demo-hint">That time is now taken for the next client.</p>
          <div className="demo-actions">
            <button type="button" className="button button-primary" onClick={() => setView('owner')}>See the owner’s side</button>
            <button type="button" className="button button-secondary" onClick={() => setReceipt(null)}>Book another</button>
          </div>
        </div>
      ) : (
        <div className="demo-pane" key="client">
          <p className="demo-label">Service</p>
          <div className="demo-options" role="group" aria-label="Service">
            {SERVICES.map((s) => (
              <button key={s.id} type="button" className="demo-option" aria-pressed={s.id === serviceId} onClick={() => setServiceId(s.id)}>
                <span>{s.name}<small>{s.minutes} min</small></span>
                <strong>${s.price}</strong>
              </button>
            ))}
          </div>
          <p className="demo-label">Day</p>
          {dayPicker}
          <p className="demo-label">Time</p>
          <div className="demo-times" role="group" aria-label="Time">
            {TIMES.map((label, i) => (
              <button
                key={label}
                type="button"
                className="demo-time"
                disabled={isTaken(i)}
                aria-pressed={i === time}
                aria-label={isTaken(i) ? `${label}, taken` : label}
                onClick={() => setTime(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <button type="button" className="button button-primary demo-submit" disabled={time === null} onClick={book}>
            {time === null ? 'Pick a time' : `Book ${format(days[day], { weekday: 'short' })} at ${TIMES[time]}`}
          </button>
        </div>
      )}
      <p className="visually-hidden" role="status">
        {receipt ? `Booked: ${receipt.service} on ${receipt.dayName} at ${TIMES[receipt.time]}` : ''}
      </p>
    </div>
  )
}
