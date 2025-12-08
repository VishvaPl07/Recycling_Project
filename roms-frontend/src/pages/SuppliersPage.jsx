// src/pages/SuppliersPage.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";

const SuppliersPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({ name: "", contact_info: "" });
  const { user } = useAuth();

  const canEdit = user && ["ADMIN", "MANAGER"].includes(user.role);

  const loadSuppliers = async () => {
    const res = await api.get("core/suppliers/");
    setSuppliers(res.data);
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("core/suppliers/", form);
    setForm({ name: "", contact_info: "" });
    loadSuppliers();
  };

  return (
    <div>
      <h1 className="page-title">Suppliers</h1>
      <p className="page-subtitle">
        Manage suppliers who provide raw material for recycling operations.
      </p>

      <section className="card table-card">
        <div className="card-header">
          <h2 className="card-title">Supplier list</h2>
          <p className="card-subtitle">
            Overview of all active suppliers in the system.
          </p>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Supplier</th>
              <th>Contact Info</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.contact_info || "-"}</td>
                <td>{s.is_active ? "Active" : "Inactive"}</td>
              </tr>
            ))}
            {suppliers.length === 0 && (
              <tr>
                <td colSpan="3">No suppliers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {canEdit && (
        <section className="card mt-20">
          <div className="card-header">
            <h2 className="card-title">Add supplier</h2>
            <p className="card-subtitle">
              Only ADMIN and MANAGER can create or update suppliers.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                className="form-input"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Supplier name"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contact info</label>
              <textarea
                className="form-textarea"
                name="contact_info"
                value={form.contact_info}
                onChange={handleChange}
                placeholder="Phone, email, address..."
                rows={3}
              />
            </div>
            <button type="submit" className="btn btn-primary mt-16">
              Save supplier
            </button>
          </form>
        </section>
      )}
    </div>
  );
};

export default SuppliersPage;
