import api from "./api";

export const instituteApi = {
  getAll: () => api.get("/institutes"),
  create: (data) => api.post("/institutes", data),
  update: (id, data) => api.put(`/institutes/${id}`, data),
  remove: (id) => api.delete(`/institutes/${id}`),
};

export const academicYearApi = {
  getAll: () => api.get("/academic-years"),
  create: (data) => api.post("/academic-years", data),
  activate: (id) => api.put(`/academic-years/${id}/activate`),
  remove: (id) => api.delete(`/academic-years/${id}`),
};

export const feeApi = {
  getStructures: () => api.get("/fees/structures"),
  createStructure: (data) => api.post("/fees/structures", data),
  deleteStructure: (id) => api.delete(`/fees/structures/${id}`),
  getPayments: () => api.get("/fees/payments"),
  recordPayment: (data) => api.post("/fees/payments", data),
  deletePayment: (id) => api.delete(`/fees/payments/${id}`),
  getSummary: () => api.get("/fees/summary"),
};

export const timetableApi = {
  getAll: () => api.get("/timetable"),
  create: (data) => api.post("/timetable", data),
  remove: (id) => api.delete(`/timetable/${id}`),
};

export const noticeApi = {
  getAll: () => api.get("/notices"),
  create: (data) => api.post("/notices", data),
  remove: (id) => api.delete(`/notices/${id}`),
};

export const leaveApi = {
  getAll: () => api.get("/leaves"),
  create: (data) => api.post("/leaves", data),
  updateStatus: (id, status, reviewRemarks = "") =>
    api.put(`/leaves/${id}/status`, { status, reviewRemarks }),
  remove: (id) => api.delete(`/leaves/${id}`),
};

export const libraryApi = {
  getBooks: () => api.get("/library/books"),
  addBook: (data) => api.post("/library/books", data),
  deleteBook: (id) => api.delete(`/library/books/${id}`),
  getIssues: () => api.get("/library/issues"),
  issueBook: (data) => api.post("/library/issues", data),
  returnBook: (id) => api.put(`/library/issues/${id}/return`),
};

export const transportApi = {
  getAll: () => api.get("/transport"),
  create: (data) => api.post("/transport", data),
  remove: (id) => api.delete(`/transport/${id}`),
};
