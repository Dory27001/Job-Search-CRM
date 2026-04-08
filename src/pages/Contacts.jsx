import { useContext, useState } from "react";
import ContactContext from "../context/ContactContext.jsx";

function Contacts() {
  const { contacts, addContact, updateContact, deleteContact } =
    useContext(ContactContext);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    title: "",
    email: "",
    notes: ""
  });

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
      name: "",
      company: "",
      title: "",
      email: "",
      notes: ""
    });
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId) {
      updateContact(editingId, formData);
      clearForm();
      return;
    }

    addContact(formData);
    clearForm();
  }

  function handleEdit(contact) {
    setFormData({
      name: contact.name,
      company: contact.company,
      title: contact.title,
      email: contact.email,
      notes: contact.notes
    });
    setEditingId(contact.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?"
    );
    if (!confirmed) return;

    deleteContact(id);

    if (editingId === id) {
      clearForm();
    }
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Contacts</h1>
      <p style={styles.subtitle}>
        Recruiters and hiring managers connected to your applications.
      </p>

      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.formTitle}>
          {editingId ? "Edit Contact" : "Add New Contact"}
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={formData.title}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
          style={styles.textarea}
        />

        <div style={styles.buttonRow}>
          <button type="submit" style={styles.button}>
            {editingId ? "Update Contact" : "Add Contact"}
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

      {contacts.length === 0 ? (
        <div style={styles.emptyState}>No contacts yet.</div>
      ) : (
        <div style={styles.grid}>
          {contacts.map((contact) => (
            <div key={contact.id} style={styles.card}>
              <h2 style={styles.name}>{contact.name}</h2>
              <p><strong>Company:</strong> {contact.company}</p>
              <p><strong>Title:</strong> {contact.title}</p>
              <p><strong>Email:</strong> {contact.email}</p>

              <div style={styles.notes}>
                {contact.notes || "No notes yet."}
              </div>

              <div style={styles.cardButtons}>
                <button
                  type="button"
                  style={styles.editButton}
                  onClick={() => handleEdit(contact)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  style={styles.deleteButton}
                  onClick={() => handleDelete(contact.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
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
    marginBottom: "10px",
    color: "#0f172a"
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
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px"
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    lineHeight: "1.8"
  },
  name: {
    marginBottom: "10px",
    color: "#0f172a"
  },
  notes: {
    marginTop: "12px",
    backgroundColor: "#f1f5f9",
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
  },
  emptyState: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    color: "#64748b"
  }
};

export default Contacts;