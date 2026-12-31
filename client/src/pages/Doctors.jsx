import { doctors } from '../data/doctors'
export default function Doctors() {
  return (
    <div>
      <h1>Our Doctors</h1>
      {doctors.map((doctor) => (
        <p key={doctor.id}>{doctor.name}, {doctor.specialty}</p>
      ))}
    </div>
  )
}