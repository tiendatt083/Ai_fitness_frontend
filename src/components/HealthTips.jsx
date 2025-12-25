/**
 * Displays training, nutrition, and lifestyle tips.
 */
export default function HealthTips({ data }) {
  if (!data) return null;
  return (
    <div className="card">
      <h3>Gợi ý sức khỏe</h3>
      <div className="row">
        <TipsColumn title="Luyện tập" items={data.training_advice} />
        <TipsColumn title="Dinh dưỡng" items={data.nutrition_advice} />
        <TipsColumn title="Lối sống" items={data.lifestyle_habits} />
      </div>
    </div>
  );
}

function TipsColumn({ title, items }) {
  return (
    <div>
      <strong>{title}</strong>
      <ul className="list">
        {items?.map((tip, idx) => (
          <li key={idx}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}

