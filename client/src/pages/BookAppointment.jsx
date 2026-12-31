import { useState } from 'react'

const empty = { name: '', doctor: '', date: '', time: '' , phone_number: ''}

export default function BookAppointment() {
  const [form, setForm] = useState(empty)
  const [message, setMessage] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setMessage(`Thank you ${form.name}. You chose ${form.doctor} on ${form.date} at ${form.time}.We will contact you on ${form.phone_number}.`)
    setForm(empty)
  }

  return (
    <div>
      <h1>Book Appointment</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
        <select name="doctor" value={form.doctor} onChange={handleChange} required>
          <option value="">Select doctor</option>
          <option>Dr. Ayesha Khan</option>
          <option>Dr. Ali Raza</option>
          <option>Dr. Farhan Rahim</option>
        </select>
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="time" name="time" value={form.time} onChange={handleChange} required />
        <input type="tel"  name="phone_number" placeholder="Phone Number " value={form.phone_number} onChange={handleChange} required />
        <button type="submit">Book</button>
      </form>
      <p>{message}</p>
    </div>
  )
}