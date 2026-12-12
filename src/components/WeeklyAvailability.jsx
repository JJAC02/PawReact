import { weekdays } from '../data/weekdays'

export default function WeeklyAvailability({ bindings }) {
  return weekdays.map((day) => {
    const key = day.toLowerCase()
    return (
      <div className="availability-row" key={key}>
        <span>{day}</span>
        <input
          type="checkbox"
          id={key}
          name={key}
          aria-label={day + ' available'}
          {...bindings[key]}
        />
        <input
          type="time"
          id={key + 'Start'}
          name={key + 'Start'}
          aria-label={day + ' start time'}
          {...bindings[key + 'Start']}
        />
        <input
          type="time"
          id={key + 'End'}
          name={key + 'End'}
          aria-label={day + ' end time'}
          {...bindings[key + 'End']}
        />
      </div>
    )
  })
}
