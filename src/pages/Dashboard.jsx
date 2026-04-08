import { useContext } from "react";
import ApplicationContext from "../context/ApplicationContext.jsx";

function Dashboard() {
  const { applications } = useContext(ApplicationContext);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const totalApplications = applications.length;

  const interviews = applications.filter(
    (app) =>
      app.stage === "Phone Screen" ||
      app.stage === "Interview" ||
      app.stage === "Final Interview"
  ).length;

  const activeFollowUps = applications.filter(
    (app) => app.status === "Active"
  ).length;

  const offers = applications.filter((app) => app.stage === "Offer").length;

  const overdueCount = applications.filter((app) => {
    if (app.status !== "Active" || !app.followUpDate) return false;
    const followUp = new Date(app.followUpDate);
    followUp.setHours(0, 0, 0, 0);
    return followUp < today;
  }).length;

  const dueTodayCount = applications.filter((app) => {
    if (app.status !== "Active" || !app.followUpDate) return false;
    const followUp = new Date(app.followUpDate);
    followUp.setHours(0, 0, 0, 0);
    return followUp.getTime() === today.getTime();
  }).length;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Dashboard</h1>
      <p style={styles.subtitle}>Track your job search progress in one place.</p>

      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h2 style={styles.number}>{totalApplications}</h2>
          <p>Total Applications</p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.number}>{interviews}</h2>
          <p>Interviews</p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.number}>{activeFollowUps}</h2>
          <p>Active Follow-Ups</p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.number}>{offers}</h2>
          <p>Offers</p>
        </div>

        <div style={styles.overdueCard}>
          <h2 style={styles.number}>{overdueCount}</h2>
          <p>Overdue Follow-Ups</p>
        </div>

        <div style={styles.todayCard}>
          <h2 style={styles.number}>{dueTodayCount}</h2>
          <p>Due Today</p>
        </div>
      </div>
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
    color: "#475569",
    fontSize: "18px"
  },
  cardContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "25px",
    minWidth: "220px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  overdueCard: {
    backgroundColor: "#fee2e2",
    border: "1px solid #fca5a5",
    borderRadius: "12px",
    padding: "25px",
    minWidth: "220px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  todayCard: {
    backgroundColor: "#fef3c7",
    border: "1px solid #fcd34d",
    borderRadius: "12px",
    padding: "25px",
    minWidth: "220px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  number: {
    fontSize: "32px",
    marginBottom: "10px",
    color: "#0f172a"
  }
};

export default Dashboard;