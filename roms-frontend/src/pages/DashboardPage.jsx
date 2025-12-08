// src/pages/DashboardPage.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";

const DashboardPage = () => {
  const [stats, setStats] = useState({
    suppliers: 0,
    materials: 0,
    batches: 0,
  });
  const [recentBatches, setRecentBatches] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [suppliersRes, materialsRes, batchesRes] = await Promise.all([
        api.get("core/suppliers/"),
        api.get("core/materials/"),
        api.get("core/batches/"),
      ]);

      setStats({
        suppliers: suppliersRes.data.length,
        materials: materialsRes.data.length,
        batches: batchesRes.data.length,
      });

      // Sort batches newest first by id and take top 5
      const sortedBatches = [...batchesRes.data].sort(
        (a, b) => b.id - a.id
      );
      setRecentBatches(sortedBatches.slice(0, 5));
    } catch (err) {
      console.error("Error loading dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <div>
      {/* Page header */}
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">
        Quick snapshot of your recycling operations: suppliers, materials, and production activity.
      </p>

      {/* Stat cards */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Suppliers</div>
          <div className="stat-value">{stats.suppliers}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Raw materials</div>
          <div className="stat-value">{stats.materials}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Production batches</div>
          <div className="stat-value">{stats.batches}</div>
        </div>
      </section>

      {/* Recent batches table */}
      <section className="card table-card" style={{ marginTop: 24 }}>
        <div className="card-header">
          <h2 className="card-title">Recent batches</h2>
          <p className="card-subtitle">
            Latest production batches created in the system.
          </p>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Batch code</th>
              <th>Status</th>
              <th>Input quantity</th>
              <th>Output quantity</th>
            </tr>
          </thead>
          <tbody>
            {recentBatches.map((b) => (
              <tr key={b.id}>
                <td>{b.batch_code}</td>
                <td>{b.status}</td>
                <td>{b.input_quantity}</td>
                <td>{b.output_quantity ?? "N/A"}</td>
              </tr>
            ))}
            {recentBatches.length === 0 && (
              <tr>
                <td colSpan={4}>No batches yet. Create your first batch on the Batches page.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default DashboardPage;
