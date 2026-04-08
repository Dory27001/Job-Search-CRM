import { useEffect, useState } from "react";
import ContactContext from "./ContactContext.jsx";

const starterContacts = [
  {
    id: 1,
    name: "Maria Lopez",
    company: "Desert Tech Solutions",
    title: "Recruiter",
    email: "maria.lopez@email.com",
    notes: "Main contact for junior developer role."
  },
  {
    id: 2,
    name: "James Carter",
    company: "Valley Health Systems",
    title: "Hiring Manager",
    email: "james.carter@email.com",
    notes: "Reached out after phone screen."
  },
  {
    id: 3,
    name: "Ashley Green",
    company: "Sunrise Digital",
    title: "Talent Acquisition",
    email: "ashley.green@email.com",
    notes: "Sent interview details by email."
  }
];

function ContactProvider({ children }) {
  const [contacts, setContacts] = useState(() => {
    try {
      const savedContacts = localStorage.getItem("contacts");

      if (!savedContacts) {
        return starterContacts;
      }

      const parsedContacts = JSON.parse(savedContacts);

      if (!Array.isArray(parsedContacts) || parsedContacts.length === 0) {
        return starterContacts;
      }

      return parsedContacts;
    } catch {
      return starterContacts;
    }
  });

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  function addContact(newContact) {
    setContacts((prev) => [{ id: Date.now(), ...newContact }, ...prev]);
  }

  function updateContact(id, updatedData) {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === id ? { ...contact, ...updatedData } : contact
      )
    );
  }

  function deleteContact(id) {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  }

  return (
    <ContactContext.Provider
      value={{
        contacts,
        addContact,
        updateContact,
        deleteContact
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}

export default ContactProvider;