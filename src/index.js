import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import HeroSlider from "./Components/HeroSlider";
import Body from "./Body";
import Contactus from "./Contact";
import Account from "./Account";

// Styles
import "./Main.css";

// Functions
import handleSearch from "./App";

const NotFound = () => (
  <div style={{ textAlign: "center", padding: "50px" }}>
    <h1>404 - Page Not Found</h1>
    <p>The page you are looking for does not exist.</p>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <Router>
      <Header onSearch={handleSearch} />

      <main>
        <Routes>
          {/* Homepage */}
          <Route
            path="/"
            element={
              <>
                <HeroSlider />
                <Body />
              </>
            }
          />

          {/* Contact page */}
          <Route path="/contact" element={<Contactus />} />

          {/* Account page */}
          <Route path="/account" element={<Account />} />

          {/* 404 fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  </React.StrictMode>
);
