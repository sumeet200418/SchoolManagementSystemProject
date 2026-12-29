import { useEffect, useState } from "react";
import { academicYearApi } from "../../services/extraFeaturesService";
import PageHeader from "../../components/PageHeader";

export default function AcademicYearPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", startDate: "", endDate: "" });

  const load = async () => { const res = await academicYearApi.getAll(); setItems(res.data || []); };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await academicYearApi.create(form);
    setForm({ name: "", startDate: "", endDate: "" });
    load();
  };

  return (
    <div>
      <PageHeader title="Academic Years / Sessions" subtitle="Manage school sessions and set the active year" />
      <form onSubmit={submit} className="card p-3 mb-4">
        <div className="row g-2">
          <div className="col-md-3"><input className="form-control" placeholder="Session (e.g. 2026-27) *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="col-md-3"><input type="date" className="form-control" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
          <div className="col-md-3"><input type="date" className="form-control" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></div>
          <div className="col-md-3"><button className="btn btn-primary w-100" type="submit">Add Session</button></div>
        </div>
      </form>
      <div className="table-responsive card p-2">
        <table className="table table-hover mb-0">
          <thead><tr><th>ID</th><th>Session</th><th>Start Date</th><th>End Date</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {items.map((y) => (
              <tr key={y.id}>
                <td>{y.id}</td><td>{y.name}</td><td>{y.startDate}</td><td>{y.endDate}</td>
                <td>{y.active ? <span className="badge bg-success">Active</span> : <span className="badge bg-secondary">Inactive</span>}</td>
                <td>
                  {!y.active && <button className="btn btn-sm btn-outline-success me-2" onClick={async () => { await academicYearApi.activate(y.id); load(); }}>Activate</button>}
                  <button className="btn btn-sm btn-outline-danger" onClick={async () => { await academicYearApi.remove(y.id); load(); }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
