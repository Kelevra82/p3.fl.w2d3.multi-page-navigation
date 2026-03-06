import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import "./App.css";
import { ContactPage } from "./Pages/ContactPage";
import { Home } from "./Pages/Home";

function App() {
  return (
    <>
      <BrowserRouter>
        <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
          <div className="container-fluid">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </nav>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/contact"
            element={<ContactPage />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
