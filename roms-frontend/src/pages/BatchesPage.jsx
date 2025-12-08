// src/pages/BatchesPage.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";

const BatchesPage = () => {
  const [batches, setBatches] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // form state
  const [form, setForm] = useState({
    batch_code: "",
    input_material: "",
    input_quantity: "",
    output_quantity: "",
    status: "PLANNED",
  });

  const canEdit = user && ["ADMIN", "MANAGER"].includes(user.role);

  const loadData = async () => {
    try {
      const [batchesRes, materialsRes] = await Promise.all([
        api.get("core/batches/"),
        api.get("core/materials/"),
      ]);
      setBatches(batchesRes.data);
      setMaterials(materialsRes.data);
    } catch (err) {
      console.error("Error loading batches/materials", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      batch_code: form.batch_code,
      input_material: parseInt(form.input_material, 10),
      input_quantity: form.input_quantity,
      output_quantity: form.output_quantity || null,
      status: form.status,
    };

    try {
      await api.post("core/batches/", payload);
      // reset form
      setForm({
        batch_code: "",
        input_material: "",
        input_quantity: "",
        output_quantity: "",
        status: "PLANNED",
      });
      loadData();
    } catch (err) {
      console.error("Error creating batch", err);
      alert("Error creating batch. Check console for details.");
    }
  };

  if (loading) {
    return <div>Loading batches...</div>;
  }

  return (
    <div>
      {/* Page header */}
      <h1 className="page-title">Production Batches</h1>
      <p className="page-subtitle">
        Track planned and completed production batches in the recycling plant.
      </p>

      {/* List of batches */}
      <section className="card table-card">
        <div className="card-header">
          <h2 className="card-title">Batch overview</h2>
          <p className="card-subtitle">
            Each batch converts raw material into finished product. You can see
            status, input, and output quantities.
          </p>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Batch code</th>
              <th>Material</th>
              <th>Status</th>
              <th>Input qty</th>
              <th>Output qty</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((b) => {
              const material = materials.find((m) => m.id === b.input_material);
              return (
                <tr key={b.id}>
                  <td>{b.batch_code}</td>
                  <td>{material ? material.name : "Unknown"}</td>
                  <td>{b.status}</td>
                  <td>{b.input_quantity}</td>
                  <td>{b.output_quantity ?? "N/A"}</td>
                </tr>
              );
            })}
            {batches.length === 0 && (
              <tr>
                <td colSpan={5}>No batches created yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* Create batch form – only for MANAGER / ADMIN */}
      {canEdit && (
        <section className="card mt-20">
          <div className="card-header">
            <h2 className="card-title">Create new batch</h2>
            <p className="card-subtitle">
              Only ADMIN and MANAGER can create or update production batches.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="form">
            {/* Row 1: batch code + status */}
            <div className="form-group">
              <label className="form-label">Batch code</label>
              <input
                className="form-input"
                name="batch_code"
                value={form.batch_code}
                onChange={handleChange}
                placeholder="e.g. BATCH-2025-001"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="PLANNED">Planned</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            {/* Row 2: input material + input quantity */}
            <div className="form-group">
              <label className="form-label">Input material</label>
              <select
                className="form-select"
                name="input_material"
                value={form.input_material}
                onChange={handleChange}
                required
              >
                <option value="">Select raw material</option>
                {materials.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.unit})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Input quantity</label>
              <input
                className="form-input"
                type="number"
                step="0.001"
                name="input_quantity"
                value={form.input_quantity}
                onChange={handleChange}
                placeholder="e.g. 1000"
                required
              />
            </div>

            {/* Row 3: output quantity */}
            <div className="form-group">
              <label className="form-label">Output quantity (optional)</label>
              <input
                className="form-input"
                type="number"
                step="0.001"
                name="output_quantity"
                value={form.output_quantity}
                onChange={handleChange}
                placeholder="Fill when batch completed"
              />
            </div>

            <button type="submit" className="btn btn-primary mt-16">
              Save batch
            </button>
          </form>
        </section>
      )}

      {!canEdit && (
        <section className="card mt-20">
          <div className="card-header">
            <h2 className="card-title">Create new batch</h2>
            <p className="card-subtitle">
              You are logged in as <strong>{user.role}</strong>. Only ADMIN and
              MANAGER can create batches.
            </p>
          </div>
        </section>
      )}
    </div>
  );
};

export default BatchesPage;

