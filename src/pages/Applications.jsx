import { useContext, useMemo, useState } from "react";
import ApplicationContext from "../context/ApplicationContext.jsx";

function Applications() {
  const { applications, addApplication, updateApplication, deleteApplication } =
    useContext(ApplicationContext);

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    stage: "Applied",
    dateApplied: "",
    followUpDate: "",
    recruiter: "",
    status: "Active",
    notes: ""
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStage, setSelectedStage] = useState("All");
  const [editingId, setEditingId] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value
    });
  }

  function clearForm() {
    setFormData({
      company: "",
      role: "",
      stage: "Applied",
      dateApplied: "",
      followUpDate: "",
      recruiter: "",
      status: "Active",
      notes: ""
    });
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId) {
      updateApplication(editingId, formData);
      clearForm();
      return;
    }

    addApplication(formData);
    clearForm();
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );
    if (!confirmed) return;

    deleteApplication(id);

    if (editingId === id) {
      clearForm();
    }
  }

  function handleEdit(app) {
    setFormData({
      company: app.company,
      role: app.role,
      stage: app.stage,
      dateApplied: app.dateApplied,
      followUpDate: app.followUpDate,
      recruiter: app.recruiter,
      status: app.status,
      notes: app.notes
    });

    setEditingId(app.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const recruiterName = app.recruiter || "";
      const matchesSearch =
        app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recruiterName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStage =
        selectedStage === "All" || app.stage === selectedStage;

      return matchesSearch && matchesStage;
    });
  }, [applications, searchTerm, selectedStage]);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Applications</h1>
      <p style={styles.subtitle}>Track and manage your job applications.</p>

      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.formTitle}>
          {editingId ? "Edit Application" : "Add New Application"}
        </h2>

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="text"
          name="role"
          placeholder="Job Role"
          value={formData.role}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <select
          name="stage"
          value={formData.stage}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="Applied">Applied</option>
          <option value="Phone Screen">Phone Screen</option>
          <option value="Interview">Interview</option>
          <option value="Final Interview">Final Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>

        <input
          type="date"
          name="dateApplied"
          value={formData.dateApplied}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="date"
          name="followUpDate"
          value={formData.followUpDate}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="text"
          name="recruiter"
          placeholder="Recruiter Name"
          value={formData.recruiter}
          onChange={handleChange}
          style={styles.input}
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="Active">Active</option>
          <option value="Closed">Closed</option>
        </select>

        <textarea
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
          style={styles.textarea}
        />

        <div style={styles.buttonRow}>
          <button type="submit" style={styles.button}>
            {editingId ? "Update Application" : "Add Application"}
          </button>

          {editingId && (
            <button
              type="button"
              style={styles.cancelButton}
              onClick={clearForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="Search by company, role, or recruiter"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />

        <select
          value={selectedStage}
          onChange={(e) => setSelectedStage(e.target.value)}
          style={styles.filterSelect}
        >
          <option value="All">All Stages</option>
          <option value="Applied">Applied</option>
          <option value="Phone Screen">Phone Screen</option>
          <option value="Interview">Interview</option>
          <option value="Final Interview">Final Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div style={styles.resultsText}>
        Showing {filteredApplications.length} application(s)
      </div>

      <div style={styles.grid}>
        {filteredApplications.map((app) => (
          <div key={app.id} style={styles.card}>
            <h2 style={styles.company}>{app.company}</h2>

            <span style={getStageStyle(app.stage)}>{app.stage}</span>

            <p><strong>Role:</strong> {app.role}</p>
            <p><strong>Applied:</strong> {app.dateApplied}</p>
            <p><strong>Follow-Up:</strong> {app.followUpDate}</p>
            <p><strong>Recruiter:</strong> {app.recruiter || "N/A"}</p>
            <p><strong>Status:</strong> {app.status}</p>

            <div style={styles.notes}>
              {app.notes || "No notes yet."}
            </div>

            <div style={styles.cardButtons}>
              <button style={styles.editButton} onClick={() => handleEdit(app)}>
                Edit
              </button>

              <button
                style={styles.deleteButton}
                onClick={() => handleDelete(app.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function getStageStyle(stage) {
  const base = {
    padding: "5px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    display: "inline-block",
    marginBottom: "10px",
    fontWeight: "bold"
  };

  if (stage === "Applied") return { ...base, background: "#e0f2fe", color: "#0369a1" };
  if (stage === "Phone Screen") return { ...base, background: "#fef9c3", color: "#854d0e" };
  if (stage === "Interview") return { ...base, background: "#dcfce7", color: "#166534" };
  if (stage === "Final Interview") return { ...base, background: "#ede9fe", color: "#6d28d9" };
  if (stage === "Offer") return { ...base, background: "#d1fae5", color: "#065f46" };
  if (stage === "Rejected") return { ...base, background: "#fee2e2", color: "#991b1b" };

  return base;
}

const styles = {
  page: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "30px 20px",
    backgroundColor: "#f8fafc",
    minHeight: "100vh"
  },
  title: {
    marginBottom: "10px"
  },
  subtitle: {
    marginBottom: "25px",
    color: "#475569"
  },
  form: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    marginBottom: "30px",
    display: "grid",
    gap: "15px"
  },
  formTitle: {
    margin: 0,
    color: "#0f172a"
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px"
  },
  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    minHeight: "90px",
    resize: "vertical"
  },
  buttonRow: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap"
  },
  button: {
    backgroundColor: "#0f172a",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer"
  },
  cancelButton: {
    backgroundColor: "#94a3b8",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer"
  },
  filterBar: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "15px"
  },
  searchInput: {
    flex: "1",
    minWidth: "250px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    backgroundColor: "white"
  },
  filterSelect: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    backgroundColor: "white"
  },
  resultsText: {
    marginBottom: "20px",
    color: "#475569",
    fontSize: "14px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px"
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },
  company: {
    marginBottom: "5px",
    color: "#0f172a"
  },
  notes: {
    marginTop: "10px",
    background: "#f1f5f9",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "15px"
  },
  cardButtons: {
    display: "flex",
    gap: "10px"
  },
  editButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  deleteButton: {
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Applications;