import WorkoutPlan from "../components/WorkoutPlan";
import MealPlan from "../components/MealPlan";
import HealthTips from "../components/HealthTips";

export default function Result({ results }) {
  const { analysis, workout, meal, tips, comment } = results || {};

  return (
    <div className="layout">
      <div className="card">
        <h2>Kết quả phân tích</h2>
        {!analysis && <p>Chưa có dữ liệu. Hãy vào Bảng điều khiển để tạo kế hoạch.</p>}
        {analysis && (
          <>
            <div className="metrics-grid">
              <Metric label="BMI" value={analysis.bmi?.toFixed(1)} />
              <Metric label="BMR" value={`${analysis.bmr?.toFixed(0)} kcal`} />
              <Metric label="TDEE" value={`${analysis.tdee?.toFixed(0)} kcal`} />
              <Metric label="Calo mục tiêu" value={`${analysis.target_calories?.toFixed(0)} kcal`} />
              <Metric label="Tình trạng" value={analysis.body_status} />
            </div>
            {comment?.comment && (
              <div className="body-comment">
                <h3>💬 Nhận xét từ AI</h3>
                <p>{comment.comment}</p>
              </div>
            )}
          </>
        )}
      </div>
      <WorkoutPlan plan={workout} />
      <MealPlan data={meal} />
      <HealthTips data={tips} />
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
    </div>
  );
}

