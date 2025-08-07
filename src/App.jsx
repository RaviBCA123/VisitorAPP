import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import VisitorPage from "./Pages/VisitorPage";
import EventPage from "./Pages/EventPage";

function App() {
  return (
    <BrowserRouter>

      <header className="bg-dark text-white py-3">
        <div className="container">
          <h1 className="text-center">Visitor-Page</h1>
        </div>
      </header>


      <nav className="bg-light py-2">
        <div className="container d-flex gap-3">
          <Link to="/" className="btn btn-outline-primary">Visitor</Link>
          <Link to="/events" className="btn btn-outline-secondary">Events</Link>
        </div>
      </nav>


      <main className="container mt-4">
        <Routes>
          <Route path="/" element={<VisitorPage />} />
          <Route path="/events" element={<EventPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
