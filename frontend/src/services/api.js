const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
    throw new Error("Missing VITE_API_URL in frontend/.env");
}

export async function predictMentalHealth(studentData) {
    const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentData),
    });

    if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(
            typeof errData.detail === "string"
                ? errData.detail
                : "Prediction failed. Please verify your inputs."
        );
    }

    return response.json();
}
