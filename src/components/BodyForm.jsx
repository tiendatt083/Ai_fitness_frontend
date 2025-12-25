import { useState } from "react";

/**
 * Collects user body metrics and goals, then notifies parent via onSubmit.
 */
export default function BodyForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    height: 170,
    weight: 70,
    age: 28,
    gender: "male",
    activity_level: "moderate",
    goal: "maintain",
    dietary_preference: "balanced",
    days: 1,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
    >
      <div className="row">
        <div>
          <label>Chiều cao (cm)</label>
          <input
            type="number"
            name="height"
            value={form.height}
            onChange={handleChange}
            min="100"
            max="250"
            step="0.1"
            required
          />
        </div>
        <div>
          <label>Cân nặng (kg)</label>
          <input
            type="number"
            name="weight"
            value={form.weight}
            onChange={handleChange}
            min="30"
            max="300"
            step="0.1"
            required
          />
        </div>
      </div>
      <div className="row">
        <div>
          <label>Tuổi</label>
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            min="10"
            max="120"
            required
          />
        </div>
        <div>
          <label>Giới tính</label>
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="male">Nam</option>
            <option value="female">Nữ</option>
            <option value="other">Khác</option>
          </select>
        </div>
      </div>
      <div className="row">
        <div>
          <label>Mức độ hoạt động</label>
          <select
            name="activity_level"
            value={form.activity_level}
            onChange={handleChange}
          >
            <option value="sedentary">Ít vận động</option>
            <option value="light">Vận động nhẹ</option>
            <option value="moderate">Vận động vừa</option>
            <option value="active">Vận động nhiều</option>
            <option value="very_active">Rất nhiều</option>
          </select>
        </div>
        <div>
          <label>Mục tiêu</label>
          <select name="goal" value={form.goal} onChange={handleChange}>
            <option value="lose">Giảm mỡ</option>
            <option value="maintain">Giữ cân</option>
            <option value="gain">Tăng cơ</option>
          </select>
        </div>
      </div>
      <div className="row">
        <div>
          <label>Chế độ ăn</label>
          <select
            name="dietary_preference"
            value={form.dietary_preference}
            onChange={handleChange}
          >
            <option value="balanced">Cân bằng</option>
            <option value="vegetarian">Chay</option>
            <option value="vegan">Thuần chay</option>
            <option value="keto">Keto</option>
            <option value="paleo">Paleo</option>
          </select>
        </div>
        <div>
          <label>Số ngày thực đơn</label>
          <select name="days" value={form.days} onChange={handleChange}>
            <option value={1}>1 ngày</option>
            <option value={7}>7 ngày</option>
          </select>
        </div>
      </div>
      <button type="submit" disabled={loading}>
        {loading ? "Đang tạo kế hoạch..." : "Phân tích & tạo kế hoạch"}
      </button>
    </form>
  );
}

