import { useContext } from "react";
import ApplicationContext from "../context/ApplicationContext.jsx";

function FollowUps() {
  const { applications } = useContext(ApplicationContext);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activeApplications = applications
    .filter((app) => app.status === "Active" && app.followUpDate)
    .sort((a, b) => new Date(a.followUpDate) - new Date(b.followUpDate));

  const overdue = activeApplications.filter((app) => {
    const followUp = new Date(app.followUpDate);
    followUp.setHours(0, 0, 0, 0);
    return followUp < today;
  });

  const dueToday = activeApplications.filter((app) => {
    const followUp = new Date(app.followUpDate);
    followUp.setHours(0, 0, 0, 0);
    return followUp.getTime() === today.getTime();
  });

  const upcoming = activeApplications.filter((app) => {
    const followUp = new Date(app.followUpDate);
    followUp.setHours(0, 0, 0, 0);
    return followUp > today;
  });

  function getTimeStatus(date) {
    const followUp = new Date(date);
    followUp.setHours(0, 0, 0, 0);

    const diffTime = followUp - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return `${Math.abs(diffDays)} day(s) overdue`;
    if (diffDays === 0) return "Due today";
    return `${diffDays} day(s) left`;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Follow-Ups</h1>
      <p style={styles.subtitle}>
        Track overdue, due today, and upcoming follow-ups.
      </p>

      <section style={styles.section}>
        <h2 style={styles.overdueTitle}>Overdue</h2>
        {overdue.length > 0 ? (
          overdue.map((app) => (
            <div key={app.id} style={styles.overdueCard}>
              <h3 style={styles.company}>{app.company}</h3>
              <p><strong>Role:</strong> {app.role}</p>
              <p><strong>Stage:</strong> {app.stage}</p>
              <p><strong>Follow-Up Date:</strong> {app.followUpDate}</p>
              <p style={styles.timeText}>{getTimeStatus(app.followUpDate)}</p>
              <p><strong>Recruiter:</strong> {app.recruiter || "N/A"}</p>
              <p><strong>Notes:</strong> {app.notes || "No notes yet."}</p>
            </div>
          ))
        ) : (
          <div style={styles.emptyState}>No overdue follow-ups.</div>
        )}
      </section>

      <section style={styles.section}>
        <h2 style={styles.todayTitle}>Due Today</h2>
        {dueToday.length > 0 ? (
          dueToday.map((app) => (
            <div key={app.id} style={styles.todayCard}>
              <h3 style={styles.company}>{app.company}</h3>
              <p><strong>Role:</strong> {app.role}</p>
              <p><strong>Stage:</strong> {app.stage}</p>
              <p><strong>Follow-Up Date:</strong> {app.followUpDate}</p>
              <p style={styles.timeText}>{getTimeStatus(app.followUpDate)}</p>
              <p><strong>Recruiter:</strong> {app.recruiter || "N/A"}</p>
              <p><strong>Notes:</strong> {app.notes || "No notes yet."}</p>
            </div>
          ))
        ) : (
          <div style={styles.emptyState}>Nothing due today.</div>
        )}
      </section>

      <section style={styles.section}>
        <h2 style={styles.upcomingTitle}>Upcoming</h2>
        {upcoming.length > 0 ? (
          upcoming.map((app) => (
            <div key={app.id} style={styles.card}>
              <h3 style={styles.company}>{app.company}</h3>
              <p><strong>Role:</strong> {app.role}</p>
              <p><strong>Stage:</strong> {app.stage}</p>
              <p><strong>Follow-Up Date:</strong> {app.followUpDate}</p>
              <p style={styles.timeText}>{getTimeStatus(app.followUpDate)}</p>
              <p><strong>Recruiter:</strong> {app.recruiter || "N/A"}</p>
              <p><strong>Notes:</strong> {app.notes || "No notes yet."}</p>
            </div>
          ))
        ) : (
          <div style={styles.emptyState}>No upcoming follow-ups.</div>
        )}
      </section>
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
    marginBottom: "30px",
    color: "#475569"
  },
  section: {
    marginBottom: "30px"
  },
  overdueTitle: {
    color: "#b91c1c",
    marginBottom: "15px"
  },
  todayTitle: {
    color: "#b45309",
    marginBottom: "15px"
  },
  upcomingTitle: {
    color: "#0f172a",
    marginBottom: "15px"
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    lineHeight: "1.8"
  },
  overdueCard: {
    backgroundColor: "#fee2e2",
    border: "1px solid #fca5a5",
    borderLeft: "6px solid red",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    lineHeight: "1.8"
  },
  todayCard: {
    backgroundColor: "#fef3c7",
    border: "1px solid #fcd34d",
    borderLeft: "6px solid orange",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    lineHeight: "1.8"
  },
  company: {
    marginBottom: "8px",
    color: "#0f172a"
  },
  timeText: {
    marginTop: "5px",
    marginBottom: "8px",
    fontWeight: "bold"
  },
  emptyState: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    color: "#64748b"
  }
};

export default FollowUps;