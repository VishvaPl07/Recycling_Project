// src/pages/MaterialsPage.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";

const MaterialsPage = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // FORM state
  const [form, setForm] = useState({
    name: "",
    description: "",
    unit: "kg",
  });

  // Only ADMIN & MANAGER allowed to add materials
  const canEdit = user && ["ADMIN", "MANAGER"].includes(user.role);

  // Load data from backend
  const loadMaterials = async () => {
    try {
      const res = await api.get("core/materials/");
      setMaterials(res.data);
    } catch (err) {
      console.error("Error loading materials", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMaterials();
  }, []);

  // Input handler for form fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Submit / create new material
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("core/materials/", form);
      setForm({ name: "", description: "", unit: "kg" });
      loadMaterials();
    } catch (err) {
      console.error("Error creating material", err);
      alert("Error creating material. See console.");
    }
  };

  if (loading) return <div>Loading materials...</div>;

  return (
    <div>
      {/* Page header */}
      <h1 className="page-title">Raw Materials</h1>
      <p className="page-subtitle">
        Manage raw materials used in recycling production batches.
      </p>

      {/* Table */}
      <section className="card table-card">
        <div className="card-header">
          <h2 className="card-title">Raw material list</h2>
          <p className="card-subtitle">
            These materials can be selected when creating production batches.
          </p>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {materials.map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.unit}</td>
                <td>{m.description || "-"}</td>
              </tr>
            ))}
            {materials.length === 0 && (
              <tr>
                <td colSpan={3}>No raw materials found</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* Add Material Form */}
      {canEdit && (
        <section className="card mt-20">
          <div className="card-header">
            <h2 className="card-title">Add new Raw Material</h2>
            <p className="card-subtitle">
              Only ADMIN and MANAGER can create raw materials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label className="form-label">Material Name</label>
              <input
                className="form-input"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Waste Paper"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Optional"
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Unit</label>
              <input
                className="form-input"
                name="unit"
                value={form.unit}
                onChange={handleChange}
                placeholder="e.g. kg, ton"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary mt-16">
              Save Material
            </button>
          </form>
        </section>
      )}

      {!canEdit && (
        <section className="card mt-20">
          <div className="card-header">
            <h2 className="card-title">Add new material</h2>
            <p className="card-subtitle">
              You are logged in as <strong>{user.role}</strong>. Only ADMIN and MANAGER can create materials.
            </p>
          </div>
        </section>
      )}
    </div>
  );
};

export default MaterialsPage;
