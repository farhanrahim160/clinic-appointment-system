import { useState } from 'react'
import { doctors } from '../data/doctors'

const empty = { name: '', doctor: '', date: '', time: '', phone_number: '' }

export default function BookAppointment() {
  const [form, setForm] = useState(empty)
  const [message, setMessage] = useState('')
  const [appointments, setAppointments] = useState([])
  const today = new Date().toLocaleDateString('en-CA') // gives YYYY-MM-DD

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setMessage(`Thank you ${form.name}. You chose ${form.doctor} on ${form.date} at ${form.time}. We will contact you on ${form.phone_number}.`)
    setAppointments([...appointments, { ...form, id: Date.now() }])
    setForm(empty)
  }

  function handleCancel(id) {
    setAppointments(appointments.filter((a) => a.id !== id))
    setMessage('Appointment cancelled.')
  }

  return (
    <div>
      <h1>Book Appointment</h1>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />

        <select name="doctor" value={form.doctor} onChange={handleChange} required>
          <option value="">Select doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor.id}>{doctor.name}</option>
          ))}
        </select>

        <input type="date" name="date" min={today} value={form.date} onChange={handleChange} required />
        <input type="time" name="time" value={form.time} onChange={handleChange} required />
        <input type="tel" name="phone_number" placeholder="Phone number" value={form.phone_number} onChange={handleChange} required />

        <button type="submit">Book</button>
      </form>

      <p>{message}</p>

      <h2>Booked Appointments</h2>
      {appointments.length === 0 && <p>No appointments yet.</p>}
      <ul>
        {appointments.map((a) => (
          <li key={a.id}>
            {a.name} with {a.doctor} on {a.date} at {a.time}{' '}
            <button type="button" onClick={() => handleCancel(a.id)}>Cancel</button>
          </li>
        ))}
      </ul>
    </div>
  )
}