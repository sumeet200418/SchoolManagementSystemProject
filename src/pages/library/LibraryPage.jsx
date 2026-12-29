import { useEffect, useState } from "react";
import { libraryApi } from "../../services/extraFeaturesService";
import PageHeader from "../../components/PageHeader";

export default function LibraryPage() {
  const [books, setBooks] = useState([]);
  const [issues, setIssues] = useState([]);
  const [bookForm, setBookForm] = useState({ title: "", author: "", isbn: "", category: "", totalCopies: 5 });
  const [issueForm, setIssueForm] = useState({ bookId: "", studentName: "" });

  const load = async () => {
    const [b, i] = await Promise.all([libraryApi.getBooks(), libraryApi.getIssues()]);
    setBooks(b.data || []); setIssues(i.data || []);
  };
  useEffect(() => { load(); }, []);

  return (
    <div>
      <PageHeader title="Library Management" subtitle="Manage book catalog, issue/return logs, and late fines" />
      <form className="card p-3 mb-3" onSubmit={async (e) => { e.preventDefault(); await libraryApi.addBook({ ...bookForm, totalCopies: Number(bookForm.totalCopies), availableCopies: Number(bookForm.totalCopies) }); setBookForm({ title: "", author: "", isbn: "", category: "", totalCopies: 5 }); load(); }}>
        <div className="row g-2">
          <div className="col-md-3"><input className="form-control" placeholder="Book Title *" required value={bookForm.title} onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Author" value={bookForm.author} onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" placeholder="ISBN" value={bookForm.isbn} onChange={(e) => setBookForm({ ...bookForm, isbn: e.target.value })} /></div>
          <div className="col-md-2"><input type="number" className="form-control" placeholder="Copies" value={bookForm.totalCopies} onChange={(e) => setBookForm({ ...bookForm, totalCopies: e.target.value })} /></div>
          <div className="col-md-2"><button className="btn btn-primary w-100">Add Book</button></div>
        </div>
      </form>
      <div className="card p-2 table-responsive mb-4">
        <table className="table table-sm mb-0">
          <thead><tr><th>ID</th><th>Title</th><th>Author</th><th>ISBN</th><th>Available / Total</th></tr></thead>
          <tbody>{books.map((b) => <tr key={b.id}><td>{b.id}</td><td>{b.title}</td><td>{b.author}</td><td>{b.isbn}</td><td>{b.availableCopies} / {b.totalCopies}</td></tr>)}</tbody>
        </table>
      </div>
      <form className="card p-3 mb-3" onSubmit={async (e) => { e.preventDefault(); await libraryApi.issueBook({ bookId: Number(issueForm.bookId), studentName: issueForm.studentName }); setIssueForm({ bookId: "", studentName: "" }); load(); }}>
        <div className="row g-2">
          <div className="col-md-4"><input className="form-control" placeholder="Book ID *" required value={issueForm.bookId} onChange={(e) => setIssueForm({ ...issueForm, bookId: e.target.value })} /></div>
          <div className="col-md-5"><input className="form-control" placeholder="Student Name *" required value={issueForm.studentName} onChange={(e) => setIssueForm({ ...issueForm, studentName: e.target.value })} /></div>
          <div className="col-md-3"><button className="btn btn-success w-100">Issue Book</button></div>
        </div>
      </form>
      <div className="card p-2 table-responsive">
        <table className="table table-sm mb-0">
          <thead><tr><th>Book</th><th>Student</th><th>Due Date</th><th>Status</th><th>Fine</th><th>Action</th></tr></thead>
          <tbody>
            {issues.map((i) => (
              <tr key={i.id}><td>{i.bookTitle}</td><td>{i.studentName}</td><td>{i.dueDate}</td><td>{i.status}</td><td>₹{i.fineAmount || 0}</td>
                <td>{i.status === "ISSUED" && <button className="btn btn-sm btn-outline-primary" onClick={async () => { await libraryApi.returnBook(i.id); load(); }}>Return</button>}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
