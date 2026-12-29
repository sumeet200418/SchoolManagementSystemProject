import { useEffect, useState } from "react";
import { transportApi } from "../../services/extraFeaturesService";
import PageHeader from "../../components/PageHeader";

const init = { routeName: "", vehicleNumber: "", driverName: "", driverPhone: "", stops: "", monthlyFee: "" };

export default function TransportPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(init);

  const load = async () => { const res = await transportApi.getAll(); setItems(res.data || []); };
  useEffect(() => { load(); }, []);

  return (
    <div>
      <PageHeader title="Transport Management" subtitle="Manage school bus routes, drivers, stops, and fees" />
      <form className="card p-3 mb-4" onSubmit={async (e) => { e.preventDefault(); await transportApi.create(form); setForm(init); load(); }}>
        <div className="row g-2">
          <div className="col-md-3"><input className="form-control" placeholder="Route Name *" required value={form.routeName} onChange={(e) => setForm({ ...form, routeName: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" placeholder="Bus No." value={form.vehicleNumber} onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" placeholder="Driver Name" value={form.driverName} onChange={(e) => setForm({ ...form, driverName: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" placeholder="Driver Phone" value={form.driverPhone} onChange={(e) => setForm({ ...form, driverPhone: e.target.value })} /></div>
          <div className="col-md-2"><input type="number" className="form-control" placeholder="Monthly Fee" value={form.monthlyFee} onChange={(e) => setForm({ ...form, monthlyFee: e.target.value })} /></div>
          <div className="col-md-1"><button className="btn btn-primary w-100">Add</button></div>
          <div className="col-12"><input className="form-control" placeholder="Stops (comma separated)" value={form.stops} onChange={(e) => setForm({ ...form, stops: e.target.value })} /></div>
        </div>
      </form>
      <div className="card p-2 table-responsive">
        <table className="table table-hover mb-0">
          <thead><tr><th>Route</th><th>Bus</th><th>Driver</th><th>Phone</th><th>Stops</th><th>Fee</th><th>Action</th></tr></thead>
          <tbody>
            {items.map((r) => (
              <tr key={r.id}><td>{r.routeName}</td><td>{r.vehicleNumber}</td><td>{r.driverName}</td><td>{r.driverPhone}</td><td>{r.stops}</td><td>₹{r.monthlyFee}</td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={async () => { await transportApi.remove(r.id); load(); }}>Delete</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
