import { useEffect, useState } from "react";
import { instituteApi } from "../../services/extraFeaturesService";
import PageHeader from "../../components/PageHeader";

const initial = { name: "", code: "", boardType: "CBSE", city: "", state: "", email: "", phone: "", principalName: "" };

export default function InstituteList() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initial);
  const [msg, setMsg] = useState("");

  const load = async () => {
    try { const res = await instituteApi.getAll(); setItems(res.data || []); }
    catch { setMsg("Failed to load institutes."); }
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await instituteApi.create(form);
      setForm(initial);
      setMsg("Institute added successfully.");
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Could not add institute.");
    }
  };

  const del = async (id) => {
    await instituteApi.remove(id);
    load();
  };

  return (
    <div>
      <PageHeader title="Institutes (Multi-School Setup)" subtitle="Onboard and configure any school or institute" />
      {msg && <div className="alert alert-info py-2">{msg}</div>}
      <form onSubmit={submit} className="card p-3 mb-4">
        <div className="row g-2">
          <div className="col-md-3"><input className="form-control" placeholder="Institute Name *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" placeholder="Code *" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></div>
          <div className="col-md-2">
            <select className="form-select" value={form.boardType} onChange={(e) => setForm({ ...form, boardType: e.target.value })}>
              <option value="CBSE">CBSE</option><option value="ICSE">ICSE</option><option value="STATE">State Board</option><option value="IB">IB</option>
            </select>
          </div>
          <div className="col-md-2"><input className="form-control" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Principal Name" value={form.principalName} onChange={(e) => setForm({ ...form, principalName: e.target.value })} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} /></div>
          <div className="col-md-2"><button className="btn btn-primary w-100" type="submit">Add Institute</button></div>
        </div>
      </form>
      <div className="table-responsive card p-2">
        <table className="table table-hover mb-0">
          <thead><tr><th>ID</th><th>Code</th><th>Name</th><th>Board</th><th>City</th><th>Principal</th><th>Phone</th><th>Action</th></tr></thead>
          <tbody>
            {items.map((x) => (
              <tr key={x.id}>
                <td>{x.id}</td><td>{x.code}</td><td>{x.name}</td><td>{x.boardType}</td><td>{x.city}</td><td>{x.principalName}</td><td>{x.phone}</td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={() => del(x.id)}>Delete</button></td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan="8" className="text-center text-muted py-3">No institutes added yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
