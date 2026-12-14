import { STRESS_LEVELS } from "../constants/formOptions";

export default function LifestyleSection({ formData, onChange, onStressSelect }) {
    return (
        <section className="section">
            <h2>3. Lifestyle & Stress</h2>

            <div className="slider-group">
                <div className="slider-header">
                    <label>Daily Study Time</label>
                    <span className="value-pill">{formData.study_hours} hrs</span>
                </div>
                <input
                    type="range"
                    name="study_hours"
                    min="0"
                    max="14"
                    step="0.5"
                    value={formData.study_hours}
                    onChange={onChange}
                />
            </div>

            <div className="slider-group">
                <div className="slider-header">
                    <label>Physical Activity</label>
                    <span className="value-pill">{formData.physical_activity_hours} hrs</span>
                </div>
                <input
                    type="range"
                    name="physical_activity_hours"
                    min="0"
                    max="6"
                    step="0.5"
                    value={formData.physical_activity_hours}
                    onChange={onChange}
                />
            </div>

            <div className="slider-group">
                <div className="slider-header">
                    <label>Sleep Per Night</label>
                    <span className="value-pill">{formData.sleep_hours_per_night} hrs</span>
                </div>
                <input
                    type="range"
                    name="sleep_hours_per_night"
                    min="2"
                    max="12"
                    step="0.5"
                    value={formData.sleep_hours_per_night}
                    onChange={onChange}
                />
            </div>

            <div className="field" style={{ marginTop: "1rem" }}>
                <label>Current Stress Level</label>
                <div className="pill-selector">
                    {STRESS_LEVELS.map((level) => (
                        <button
                            type="button"
                            key={level}
                            className={`pill-btn ${formData.stress_level === level ? "active" : ""}`}
                            onClick={() => onStressSelect(level)}
                        >
                            {level}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
