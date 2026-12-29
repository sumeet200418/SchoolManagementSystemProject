import { useEffect, useState } from "react";
import { timetableApi } from "../../services/extraFeaturesService";
import PageHeader from "../../components/PageHeader";

const init = { className: "", sectionName: "", subjectName: "", teacherId: "", teacherName: "", dayOfWeek: "MONDAY", startTime: "09:00", endTime: "09:45", roomNumber: "" };

export default function TimetablePage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(init);
  const [msg, setMsg] = useState("");

  const load = async () => { const res = await timetableApi.getAll(); setItems(res.data || []); };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await timetableApi.create({ ...form, teacherId: form.teacherId ? Number(form.teacherId) : null });
      setForm(init); setMsg("Period added."); load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Scheduling conflict or error.");
    }
  };

  return (
    <div>
      <PageHeader title="Timetable & Period Scheduling" subtitle="Assign subjects and teachers with automatic conflict detection" />
      {msg && <div className="alert alert-info py-2">{msg}</div>}
      <form className="card p-3 mb-4" onSubmit={submit}>
        <div className="row g-2">
          <div className="col-md-2"><input className="form-control" placeholder="Class" value={form.className} onChange={(e) => setForm({ ...form, className: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" placeholder="Subject *" required value={form.subjectName} onChange={(e) => setForm({ ...form, subjectName: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" placeholder="Teacher Name" value={form.teacherName} onChange={(e) => setForm({ ...form, teacherName: e.target.value })} /></div>
          <div className="col-md-2">
            <select className="form-select" value={form.dayOfWeek} onChange={(e) => setForm({ ...form, dayOfWeek: e.target.value })}>
              {["MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY"].map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="col-md-1"><input className="form-control" placeholder="Start" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} /></div>
          <div className="col-md-1"><input className="form-control" placeholder="End" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} /></div>
          <div className="col-md-2"><button className="btn btn-primary w-100">Add Slot</button></div>
        </div>
      </form>
      <div className="card p-2 table-responsive">
        <table className="table table-hover mb-0">
          <thead><tr><th>Day</th><th>Time</th><th>Class</th><th>Subject</th><th>Teacher</th><th>Action</th></tr></thead>
          <tbody>
            {items.map((t) => (
              <tr key={t.id}><td>{t.dayOfWeek}</td><td>{t.startTime} - {t.endTime}</td><td>{t.className}</td><td>{t.subjectName}</td><td>{t.teacherName}</td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={async () => { await timetableApi.remove(t.id); load(); }}>Delete</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
