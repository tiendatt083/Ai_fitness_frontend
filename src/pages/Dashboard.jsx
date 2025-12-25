import { useState } from "react";
import BodyForm from "../components/BodyForm";
import {
  analyzeBody,
  generateBodyComment,
  generateWorkout,
  generateMeal,
  generateHealthTips,
} from "../services/api";

export default function Dashboard({ onComplete }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (form) => {
    setLoading(true);
    setError("");
    try {
      const bodyData = {
        height: Number(form.height),
        weight: Number(form.weight),
        age: Number(form.age),
        gender: form.gender,
        activity_level: form.activity_level,
        goal: form.goal,
      };

      // Request health analysis and AI plans in parallel
      const [analysisRes, workoutRes, mealRes, tipsRes, commentRes] = await Promise.all([
        analyzeBody(bodyData),
        generateWorkout({
          goal: form.goal,
          activity_level: form.activity_level,
          gender: form.gender,
        }),
        generateMeal({
          goal: form.goal,
          dietary_preference: form.dietary_preference,
          days: Number(form.days),
        }),
        generateHealthTips({
          goal: form.goal,
          activity_level: form.activity_level,
        }),
        generateBodyComment(bodyData),
      ]);

      onComplete({
        analysis: analysisRes.data,
        workout: workoutRes.data,
        meal: mealRes.data,
        tips: tipsRes.data,
        comment: commentRes.data,
      });
    } catch (err) {
      setError(err.response?.data?.detail || "Tạo kế hoạch không thành công");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout">
      <div className="card">
        <h2>Nhập thông tin cơ thể của bạn</h2>
        <BodyForm onSubmit={handleGenerate} loading={loading} />
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}

