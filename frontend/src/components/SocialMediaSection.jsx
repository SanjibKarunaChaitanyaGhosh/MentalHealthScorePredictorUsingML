import { PLATFORMS, PURPOSES } from "../constants/formOptions";

export default function SocialMediaSection({ formData, onChange }) {
    return (
        <section className="section">
            <h2>2. Social Media Usage</h2>
            <div className="grid-2">
                <div className="field">
                    <label>Most Used Platform</label>
                    <select
                        name="most_used_platform"
                        value={formData.most_used_platform}
                        onChange={onChange}
                    >
                        {PLATFORMS.map((platform) => (
                            <option key={platform} value={platform}>
                                {platform}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="field">
                    <label>Primary Purpose</label>
                    <select
                        name="purpose_of_use"
                        value={formData.purpose_of_use}
                        onChange={onChange}
                    >
                        {PURPOSES.map((purpose) => (
                            <option key={purpose} value={purpose}>
                                {purpose}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="slider-group">
                <div className="slider-header">
                    <label>Daily Social Media Usage</label>
                    <span className="value-pill">{formData.avg_daily_usage_hours} hrs</span>
                </div>
                <input
                    type="range"
                    name="avg_daily_usage_hours"
                    min="0"
                    max="16"
                    step="0.5"
                    value={formData.avg_daily_usage_hours}
                    onChange={onChange}
                />
            </div>

            <div className="slider-group">
                <div className="slider-header">
                    <label>Daily Phone Unlocks</label>
                    <span className="value-pill">{formData.daily_unlocks} times</span>
                </div>
                <input
                    type="range"
                    name="daily_unlocks"
                    min="0"
                    max="250"
                    step="5"
                    value={formData.daily_unlocks}
                    onChange={onChange}
                />
            </div>
        </section>
    );
}
