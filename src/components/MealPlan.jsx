/**
 * Displays meal plans for 1 or 7 days.
 */
export default function MealPlan({ data }) {
  if (!data) return null;
  return (
    <div className="card">
      <h3>🍽️ Thực đơn dinh dưỡng</h3>
      <div className="meal-days">
        {data.days?.map((day) => (
          <div key={day.day} className="meal-day">
            <h4 className="meal-day-title">{day.day}</h4>
            <div className="meals-list">
              {day.meals?.map((meal, idx) => (
                <div key={idx} className="meal-item">
                  <div className="meal-header">
                    <span className="pill">{meal.meal_time}</span>
                    <strong className="meal-name">{meal.dish_name}</strong>
                  </div>
                  <div className="meal-macros">
                    <span className="macro">{meal.calories} kcal</span>
                    <span className="macro">P: {meal.protein}g</span>
                    <span className="macro">C: {meal.carbs}g</span>
                    <span className="macro">F: {meal.fat}g</span>
                  </div>
                  <div className="meal-recipe">{meal.recipe}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

