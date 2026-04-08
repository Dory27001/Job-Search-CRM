import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Applications from "./pages/Applications.jsx";
import Contacts from "./pages/Contacts.jsx";
import FollowUps from "./pages/FollowUps.jsx";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/followups" element={<FollowUps />} />
      </Routes>
    </Router>
  );
}

export default App;