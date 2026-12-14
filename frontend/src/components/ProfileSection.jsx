export default function ProfileSection({ formData, onChange }) {
    return (
        <section className="section">
            <h2>1. Student Profile</h2>
            <div className="grid-2">
                <div className="field">
                    <label>Age</label>
                    <input
                        type="number"
                        name="age"
                        min="10"
                        max="100"
                        value={formData.age}
                        onChange={onChange}
                        required
                    />
                </div>

                <div className="field">
                    <label>Gender</label>
                    <select name="gender" value={formData.gender} onChange={onChange}>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                    </select>
                </div>

                <div className="field">
                    <label>Country</label>
                    <input
                        type="text"
                        name="country"
                        placeholder="e.g. India, USA, UK"
                        value={formData.country}
                        onChange={onChange}
                        required
                    />
                </div>

                <div className="field">
                    <label>Academic Level</label>
                    <select
                        name="academic_level"
                        value={formData.academic_level}
                        onChange={onChange}
                    >
                        <option value="High School">High School</option>
                        <option value="Undergraduate">Undergraduate</option>
                        <option value="Graduate">Graduate</option>
                    </select>
                </div>
            </div>
        </section>
    );
}
