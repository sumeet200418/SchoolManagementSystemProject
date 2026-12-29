import { useEffect, useState } from "react";
import { leaveApi } from "../../services/extraFeaturesService";
import PageHeader from "../../components/PageHeader";

export default function LeavesPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ applicantType: "STUDENT", applicantName: "", startDate: "", endDate: "", reason: "" });

  const load = async () => { const res = await leaveApi.getAll(); setItems(res.data || []); };
  useEffect(() => { load(); }, []);

  return (
    <div>
      <PageHeader title="Leave Management" subtitle="Submit and approve student or teacher leave requests" />
      <form className="card p-3 mb-4" onSubmit={async (e) => { e.preventDefault(); await leaveApi.create(form); setForm({ applicantType: "STUDENT", applicantName: "", startDate: "", endDate: "", reason: "" }); load(); }}>
        <div className="row g-2">
          <div className="col-md-2"><select className="form-select" value={form.applicantType} onChange={(e) => setForm({ ...form, applicantType: e.target.value })}><option>STUDENT</option><option>TEACHER</option></select></div>
          <div className="col-md-3"><input className="form-control" placeholder="Name *" required value={form.applicantName} onChange={(e) => setForm({ ...form, applicantName: e.target.value })} /></div>
          <div className="col-md-2"><input type="date" className="form-control" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
          <div className="col-md-2"><input type="date" className="form-control" required value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Reason *" required value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} /></div>
          <div className="col-md-2"><button className="btn btn-primary w-100">Submit Leave</button></div>
        </div>
      </form>
      <div className="card p-2 table-responsive">
        <table className="table table-hover mb-0">
          <thead><tr><th>Type</th><th>Name</th><th>Dates</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {items.map((l) => (
              <tr key={l.id}>
                <td>{l.applicantType}</td><td>{l.applicantName}</td><td>{l.startDate} to {l.endDate}</td><td>{l.reason}</td>
                <td><span className={`badge bg-${l.status === "APPROVED" ? "success" : l.status === "REJECTED" ? "danger" : "secondary"}`}>{l.status}</span></td>
                <td>
                  <button className="btn btn-sm btn-outline-success me-1" onClick={async () => { await leaveApi.updateStatus(l.id, "APPROVED"); load(); }}>Approve</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={async () => { await leaveApi.updateStatus(l.id, "REJECTED"); load(); }}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
