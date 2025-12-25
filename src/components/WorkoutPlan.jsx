/**
 * Displays a 7-day workout plan.
 */
export default function WorkoutPlan({ plan }) {
  if (!plan) return null;
  return (
    <div className="card">
      <h3>💪 Lịch tập luyện 7 ngày</h3>
      <div className="workout-days">
        {plan.plan?.map((day) => (
          <div key={day.day} className="workout-day">
            <div className="workout-day-header">
              <span className="pill">{day.muscle_group}</span>
              <strong>{day.day}</strong>
            </div>
            <ul className="exercise-list">
              {day.exercises?.map((ex, idx) => (
                <li key={idx} className="exercise-item">
                  <span className="exercise-name">{ex.name}</span>
                  <span className="exercise-details">
                    {ex.sets} hiệp × {ex.reps} lần (nghỉ {ex.rest_time})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

