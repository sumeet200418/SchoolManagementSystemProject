import { useEffect, useState } from "react";
import { noticeApi } from "../../services/extraFeaturesService";
import PageHeader from "../../components/PageHeader";

export default function NoticesPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", audience: "ALL", priority: "NORMAL", postedBy: "Admin" });

  const load = async () => { const res = await noticeApi.getAll(); setItems(res.data || []); };
  useEffect(() => { load(); }, []);

  return (
    <div>
      <PageHeader title="Notices & Announcements" subtitle="Publish school-wide or audience-specific circulars" />
      <form className="card p-3 mb-4" onSubmit={async (e) => { e.preventDefault(); await noticeApi.create(form); setForm({ title: "", content: "", audience: "ALL", priority: "NORMAL", postedBy: "Admin" }); load(); }}>
        <div className="row g-2">
          <div className="col-md-4"><input className="form-control" placeholder="Notice Title *" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div className="col-md-2"><select className="form-select" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}><option>ALL</option><option>TEACHERS</option><option>STUDENTS</option><option>PARENTS</option></select></div>
          <div className="col-md-2"><select className="form-select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}><option>LOW</option><option>NORMAL</option><option>HIGH</option><option>URGENT</option></select></div>
          <div className="col-md-2"><input className="form-control" placeholder="Posted By" value={form.postedBy} onChange={(e) => setForm({ ...form, postedBy: e.target.value })} /></div>
          <div className="col-md-2"><button className="btn btn-primary w-100">Publish</button></div>
          <div className="col-12"><textarea className="form-control" rows="2" placeholder="Notice Content *" required value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></div>
        </div>
      </form>
      <div className="row g-3">
        {items.map((n) => (
          <div className="col-md-6" key={n.id}>
            <div className="card p-3">
              <div className="d-flex justify-content-between">
                <h6>{n.title}</h6>
                <span className="badge bg-warning text-dark">{n.priority}</span>
              </div>
              <p className="mb-2">{n.content}</p>
              <div className="d-flex justify-content-between align-items-center">
                <small className="text-muted">For: {n.audience} • {n.publishDate}</small>
                <button className="btn btn-sm btn-outline-danger" onClick={async () => { await noticeApi.remove(n.id); load(); }}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
