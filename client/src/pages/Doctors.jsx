const doctors = [
  { id: 1, name: 'Dr. Ayesha Khan', specialty: 'Dentist' },
  { id: 2, name: 'Dr. Ali Raza', specialty: 'Skin Specialist' },
]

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