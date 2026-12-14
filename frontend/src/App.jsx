import { useState } from "react";
import "./App.css";
import { INITIAL_FORM_DATA } from "./constants/formOptions";
import { predictMentalHealth } from "./services/api";
import Header from "./components/Header";
import ProfileSection from "./components/ProfileSection";
import SocialMediaSection from "./components/SocialMediaSection";
import LifestyleSection from "./components/LifestyleSection";
import PredictionResult from "./components/PredictionResult";

export default function App() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" || type === "range" ? Number(value) : value,
    }));
  };

  const handleStressSelect = (level) => {
    setFormData((prev) => ({ ...prev, stress_level: level }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await predictMentalHealth(formData);
      setPrediction(data.predicted_mental_health_score);
    } catch (err) {
      setError(err.message || "Could not connect to the prediction server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="card">
        <Header />

        <form onSubmit={handleSubmit}>
          <ProfileSection formData={formData} onChange={handleChange} />
          <SocialMediaSection formData={formData} onChange={handleChange} />
          <LifestyleSection
            formData={formData}
            onChange={handleChange}
            onStressSelect={handleStressSelect}
          />

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Analyzing Habits..." : "Predict Mental Health Score"}
          </button>
        </form>

        {error && <div className="error-box">⚠️ {error}</div>}
        <PredictionResult score={prediction} />
      </div>
    </div>
  );
}
