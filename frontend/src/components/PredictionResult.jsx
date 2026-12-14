export default function PredictionResult({ score }) {
    if (score === null) return null;

    const getScoreTheme = (val) => {
        if (val >= 7.5) return { label: "Healthy Balance", color: "#16a34a", bg: "#dcfce7" };
        if (val >= 5.0) return { label: "Moderate / Watch Habits", color: "#d97706", bg: "#fef3c7" };
        return { label: "High Strain / At Risk", color: "#dc2626", bg: "#fee2e2" };
    };

    const theme = getScoreTheme(score);
    const fillPercent = Math.min(Math.max((score / 10) * 100, 0), 100);

    return (
        <div className="result-card" style={{ borderColor: theme.color }}>
            <div className="result-top">
                <div>
                    <span className="result-subtitle">Predicted Mental Health Score</span>
                    <div className="score-display" style={{ color: theme.color }}>
                        {score} <span className="score-max">/ 10</span>
                    </div>
                </div>
                <span
                    className="status-tag"
                    style={{ backgroundColor: theme.bg, color: theme.color }}
                >
                    {theme.label}
                </span>
            </div>

            <div className="progress-track">
                <div
                    className="progress-fill"
                    style={{ width: `${fillPercent}%`, backgroundColor: theme.color }}
                />
            </div>
        </div>
    );
}
