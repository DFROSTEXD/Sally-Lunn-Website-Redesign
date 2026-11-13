import './BusinessHours.css'

function BusinessHours({ hours }) {

  return (
    <section className="business-hours page-section">

      <h2 className="business-hours-title">
        Hours
      </h2>

      <div className="business-hours-list">
        {hours.map((schedule) => (
          <p key={schedule.day}>
            {schedule.day}: {schedule.hours}
          </p>
        ))}
      </div>

    </section>
  )
}

export default BusinessHours