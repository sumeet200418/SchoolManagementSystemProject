import { useEffect, useState } from "react";
import { feeApi } from "../../services/extraFeaturesService";
import PageHeader from "../../components/PageHeader";

export default function FeesPage() {
  const [structures, setStructures] = useState([]);
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState({ totalStructures: 0, totalPayments: 0, totalCollected: 0 });
  const [sForm, setSForm] = useState({ feeName: "", amount: "", frequency: "ANNUAL", className: "" });
  const [pForm, setPForm] = useState({ studentName: "", feeName: "", amountPaid: "", paymentMode: "UPI", status: "PAID" });

  const load = async () => {
    const [s, p, sum] = await Promise.all([feeApi.getStructures(), feeApi.getPayments(), feeApi.getSummary()]);
    setStructures(s.data || []); setPayments(p.data || []); setSummary(sum.data || {});
  };
  useEffect(() => { load(); }, []);

  return (
    <div>
      <PageHeader title="Fee Management" subtitle="Configure fee structures and track student fee payments" />
      <div className="row g-3 mb-4">
        <div className="col-md-4"><div className="card p-3"><small className="text-muted">Fee Structures</small><h4>{summary.totalStructures}</h4></div></div>
        <div className="col-md-4"><div className="card p-3"><small className="text-muted">Payments Recorded</small><h4>{summary.totalPayments}</h4></div></div>
        <div className="col-md-4"><div className="card p-3"><small className="text-muted">Total Collected</small><h4>₹{summary.totalCollected || 0}</h4></div></div>
      </div>

      <h5 className="mb-2">Add Fee Structure</h5>
      <form className="card p-3 mb-3" onSubmit={async (e) => { e.preventDefault(); await feeApi.createStructure(sForm); setSForm({ feeName: "", amount: "", frequency: "ANNUAL", className: "" }); load(); }}>
        <div className="row g-2">
          <div className="col-md-3"><input className="form-control" placeholder="Fee Name *" required value={sForm.feeName} onChange={(e) => setSForm({ ...sForm, feeName: e.target.value })} /></div>
          <div className="col-md-2"><input type="number" className="form-control" placeholder="Amount *" required value={sForm.amount} onChange={(e) => setSForm({ ...sForm, amount: e.target.value })} /></div>
          <div className="col-md-2"><select className="form-select" value={sForm.frequency} onChange={(e) => setSForm({ ...sForm, frequency: e.target.value })}><option>MONTHLY</option><option>QUARTERLY</option><option>ANNUAL</option><option>ONE_TIME</option></select></div>
          <div className="col-md-3"><input className="form-control" placeholder="Class Name (e.g. Class 10)" value={sForm.className} onChange={(e) => setSForm({ ...sForm, className: e.target.value })} /></div>
          <div className="col-md-2"><button className="btn btn-primary w-100">Add Fee</button></div>
        </div>
      </form>

      <h5 className="mb-2">Record Fee Payment</h5>
      <form className="card p-3 mb-4" onSubmit={async (e) => { e.preventDefault(); await feeApi.recordPayment(pForm); setPForm({ studentName: "", feeName: "", amountPaid: "", paymentMode: "UPI", status: "PAID" }); load(); }}>
        <div className="row g-2">
          <div className="col-md-3"><input className="form-control" placeholder="Student Name *" required value={pForm.studentName} onChange={(e) => setPForm({ ...pForm, studentName: e.target.value })} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Fee Name *" required value={pForm.feeName} onChange={(e) => setPForm({ ...pForm, feeName: e.target.value })} /></div>
          <div className="col-md-2"><input type="number" className="form-control" placeholder="Amount *" required value={pForm.amountPaid} onChange={(e) => setPForm({ ...pForm, amountPaid: e.target.value })} /></div>
          <div className="col-md-2"><select className="form-select" value={pForm.paymentMode} onChange={(e) => setPForm({ ...pForm, paymentMode: e.target.value })}><option>UPI</option><option>CASH</option><option>CARD</option><option>BANK_TRANSFER</option></select></div>
          <div className="col-md-2"><button className="btn btn-success w-100">Record</button></div>
        </div>
      </form>

      <div className="card p-2 table-responsive mb-4">
        <table className="table table-sm mb-0">
          <thead><tr><th>Receipt</th><th>Student</th><th>Fee</th><th>Amount</th><th>Mode</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}><td>{p.receiptNumber}</td><td>{p.studentName}</td><td>{p.feeName}</td><td>₹{p.amountPaid}</td><td>{p.paymentMode}</td><td>{p.paymentDate}</td><td><span className="badge bg-success">{p.status}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
