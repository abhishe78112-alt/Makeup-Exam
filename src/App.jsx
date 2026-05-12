import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Participants from "./pages/Participants";

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/events"
          element={<Events />}
        />

        <Route
          path="/participants"
          element={<Participants />}
        />

      </Routes>

      <footer className="footer">
        <p>
          Event Management Dashboard
        </p>
      </footer>

    </BrowserRouter>
  );
}

export default App;