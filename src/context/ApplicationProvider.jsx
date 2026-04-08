import { useEffect, useState } from "react";
import ApplicationContext from "./ApplicationContext.jsx";
import applicationsData from "../data/applications.js";

function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(() => {
    const savedApplications = localStorage.getItem("applications");
    return savedApplications ? JSON.parse(savedApplications) : applicationsData;
  });

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  function addApplication(newApplication) {
    setApplications((prev) => [{ id: Date.now(), ...newApplication }, ...prev]);
  }

  function updateApplication(id, updatedData) {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updatedData } : app))
    );
  }

  function deleteApplication(id) {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  }

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        addApplication,
        updateApplication,
        deleteApplication
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export default ApplicationProvider;