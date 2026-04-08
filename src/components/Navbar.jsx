import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>
        Job Search <span style={styles.crm}>CRM</span>
      </h1>

      <div style={styles.links}>
        <NavLink to="/" end style={({ isActive }) => getLinkStyle(isActive)}>
          Dashboard
        </NavLink>
        <NavLink
          to="/applications"
          style={({ isActive }) => getLinkStyle(isActive)}
        >
          Applications
        </NavLink>
        <NavLink
          to="/contacts"
          style={({ isActive }) => getLinkStyle(isActive)}
        >
          Contacts
        </NavLink>
        <NavLink
          to="/followups"
          style={({ isActive }) => getLinkStyle(isActive)}
        >
          Follow-Ups
        </NavLink>
      </div>
    </nav>
  );
}

function getLinkStyle(isActive) {
  return {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "500",
    padding: "8px 14px",
    borderRadius: "8px",
    backgroundColor: isActive ? "#1d4ed8" : "transparent"
  };
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 30px",
    backgroundColor: "#0f172a",
    color: "white",
    flexWrap: "wrap",
    gap: "16px"
  },
  logo: {
    margin: 0,
    fontSize: "36px",
    fontWeight: "bold",
    color: "white"
  },
  crm: {
    color: "#38bdf8",
    marginLeft: "8px"
  },
  links: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap"
  }
};

export default Navbar;