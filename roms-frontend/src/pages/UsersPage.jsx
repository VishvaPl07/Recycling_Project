import { useEffect, useState } from "react";
import api from "../api/axios";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    email: "",
    name: "",
    password: "",
    role: "OPERATOR",
  });
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      const res = await api.get("auth/admin/users/");
      setUsers(res.data);
    } catch (err) {
      console.error("Error loading users", err);
      alert("Error loading users. Check console.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post("auth/admin/users/", form);
      setForm({ email: "", name: "", password: "", role: "OPERATOR" });
      loadUsers();
    } catch (err) {
      console.error("Error creating user", err);
      alert("Error creating user. See console.");
    }
  };

  const handleToggleActive = async (userId, isActive) => {
    const user = users.find((u) => u.id === userId);
    if (!user) return;
    try {
      await api.put(`auth/admin/users/${userId}/`, {
        name: user.name,
        role: user.role,
        is_active: !isActive,
      });
      loadUsers();
    } catch (err) {
      console.error("Error updating user", err);
      alert("Error updating user. See console.");
    }
  };

  if (loading) return <div>Loading users...</div>;

  return (
    <div>
      <h1 className="page-title">Users & Roles</h1>
      <p className="page-subtitle">
        Manage user accounts and assign appropriate roles for ROMS access.
      </p>

      {/* Users table */}
      <section className="card table-card">
        <div className="card-header">
          <h2 className="card-title">Existing users</h2>
          <p className="card-subtitle">
            ADMIN can update roles and deactivate accounts.
          </p>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Name</th>
              <th>Role</th>
              <th>Active</th>
              <th>Staff</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.email}</td>
                <td>{u.name}</td>
                <td>{u.role}</td>
                <td>{u.is_active ? "Yes" : "No"}</td>
                <td>{u.is_staff ? "Yes" : "No"}</td>
                <td>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleToggleActive(u.id, u.is_active)}
                  >
                    {u.is_active ? "Deactivate" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={6}>No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* Create new user */}
      <section className="card mt-20">
        <div className="card-header">
          <h2 className="card-title">Create new user</h2>
          <p className="card-subtitle">
            New users can login using the email and password you set here.
          </p>
        </div>

        <form onSubmit={handleCreate} className="form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              className="form-input"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Role</label>
            <select
              className="form-select"
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="OPERATOR">Operator</option>
              <option value="MANAGER">Manager</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary mt-16">
            Create user
          </button>
        </form>
      </section>
    </div>
  );
};

export default UsersPage;
