// Header.jsx - Simplified and Fixed Version
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = ({ onSearch }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Navigation data
  const navItems = [
    { label: "Home", path: "/" },
    {
      label: "Engine Parts",
      path: "/engine-parts",
      submenu: [
        { label: "Engine Oil", path: "/engine-parts/oil" },
        { label: "Air Filters", path: "/engine-parts/air-filters" },
        { label: "Spark Plugs", path: "/engine-parts/spark-plugs" },
        { label: "Belts & Hoses", path: "/engine-parts/belts-hoses" },
      ],
    },
    {
      label: "Brake System",
      path: "/brake-system",
      submenu: [
        { label: "Brake Pads", path: "/brake-system/brake-pads" },
        { label: "Brake Rotors", path: "/brake-system/brake-rotors" },
        { label: "Brake Fluid", path: "/brake-system/brake-fluid" },
        { label: "Brake Lines", path: "/brake-system/brake-lines" },
      ],
    },
    { label: "Suspension", path: "/suspension" },
    { label: "Electrical", path: "/electrical" },
    // { label: "Tools", path: "/tools" },
    { label: "Contact", path: "/contact" },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle search
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() && onSearch) {
      onSearch(searchQuery.trim());
    }
    setIsSearchVisible(false);
    setSearchQuery("");
  };

  // Check if link is active
  const isActive = (path) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  return (
    <>
      {/* Header */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.95)" : "#fff",
          backdropFilter: isScrolled ? "blur(10px)" : "none",
          borderBottom: "1px solid #e5e5e5",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "70px",
          }}
        >
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              display: window.innerWidth < 769 ? "flex" : "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
            }}
          >
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path
                fill="currentColor"
                d="M3 6h18v2H3V6m0 5h18v2H3v-2m0 5h18v2H3v-2Z"
              />
            </svg>
          </button>

          {/* Logo */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              fontWeight: "bold",
              fontSize: "24px",
              color: "#1a1a1a",
              textDecoration: "none",
            }}
          >
            <span style={{ color: "#e74c3c", marginRight: "2px" }}>Auto</span>
            <span>Parts</span>
            <span
              style={{
                fontSize: "12px",
                color: "#666",
                marginLeft: "8px",
                fontWeight: "normal",
                display: window.innerWidth < 769 ? "none" : "inline",
              }}
            >
              Store
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            style={{
              flex: 1,
              marginLeft: "40px",
              display: window.innerWidth < 769 ? "none" : "block",
            }}
          >
            <ul
              style={{
                display: "flex",
                listStyle: "none",
                margin: 0,
                padding: 0,
                gap: "30px",
              }}
            >
              {navItems.map((item) => (
                <li key={item.label} style={{ position: "relative" }}>
                  <Link
                    to={item.path}
                    style={{
                      color: isActive(item.path) ? "#e74c3c" : "#333",
                      fontWeight: isActive(item.path) ? "600" : "500",
                      textDecoration: "none",
                      padding: "8px 0",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#e74c3c")}
                    onMouseLeave={(e) =>
                      (e.target.style.color = isActive(item.path)
                        ? "#e74c3c"
                        : "#333")
                    }
                  >
                    {item.label}
                    {item.submenu && (
                      <svg viewBox="0 0 24 24" width="16" height="16">
                        <path fill="currentColor" d="m7 10 5 5 5-5z" />
                      </svg>
                    )}
                  </Link>

                  {/* Dropdown */}
                  {item.submenu && (
                    <div
                      className="dropdown"
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: "0",
                        backgroundColor: "#fff",
                        border: "1px solid #e5e5e5",
                        borderRadius: "8px",
                        minWidth: "180px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        zIndex: 1001,
                        opacity: 0,
                        visibility: "hidden",
                        transform: "translateY(-10px)",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <ul
                        style={{
                          listStyle: "none",
                          margin: 0,
                          padding: "8px 0",
                        }}
                      >
                        {item.submenu.map((subItem) => (
                          <li key={subItem.label}>
                            <Link
                              to={subItem.path}
                              style={{
                                color: isActive(subItem.path)
                                  ? "#e74c3c"
                                  : "#333",
                                display: "block",
                                padding: "10px 16px",
                                fontSize: "14px",
                                textDecoration: "none",
                                transition: "background-color 0.2s ease",
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.backgroundColor = "#f8f9fa";
                                e.target.style.color = "#e74c3c";
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.backgroundColor = "transparent";
                                e.target.style.color = isActive(subItem.path)
                                  ? "#e74c3c"
                                  : "#333";
                              }}
                            >
                              {subItem.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Header Actions */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <button
              onClick={() => setIsSearchVisible(!isSearchVisible)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                color: isSearchVisible ? "#e74c3c" : "#333",
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path
                  fill="currentColor"
                  d="M21 20.3 16.7 16A7.5 7.5 0 1 0 15.3 17.7L19.6 22 21 20.6ZM10.5 16a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11Z"
                />
              </svg>
            </button>

            <Link to="/account" style={{ padding: "8px", color: "#333" }}>
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path
                  fill="currentColor"
                  d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5Z"
                />
              </svg>
            </Link>

            <Link to="/cart" style={{ padding: "8px", color: "#333" }}>
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path
                  fill="currentColor"
                  d="M7 7V6a5 5 0 0 1 10 0v1h3v14H4V7h3Zm2 0h6V6a3 3 0 0 0-6 0v1Z"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchVisible && (
          <div
            style={{
              borderTop: "1px solid #e5e5e5",
              backgroundColor: "#fff",
              padding: "20px",
            }}
          >
            <form
              onSubmit={handleSearchSubmit}
              style={{
                maxWidth: "500px",
                margin: "0 auto",
                display: "flex",
                gap: "10px",
              }}
            >
              <input
                type="text"
                placeholder="Search for auto parts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  border: "2px solid #e5e5e5",
                  borderRadius: "6px",
                  fontSize: "16px",
                  outline: "none",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#e74c3c")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e5e5")}
                autoFocus
              />
              <button
                type="submit"
                style={{
                  padding: "12px 24px",
                  backgroundColor: "#e74c3c",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 2000,
          }}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            style={{
              backgroundColor: "#fff",
              width: "280px",
              height: "100%",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                padding: "20px",
                borderBottom: "1px solid #e5e5e5",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  fontWeight: "bold",
                  fontSize: "20px",
                  color: "#1a1a1a",
                  textDecoration: "none",
                }}
              >
                <span style={{ color: "#e74c3c" }}>Auto</span>
                <span>Parts</span>
              </Link>

              <button
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "8px",
                }}
              >
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path
                    fill="currentColor"
                    d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12Z"
                  />
                </svg>
              </button>
            </div>

            <nav style={{ padding: "20px 0" }}>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {navItems.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      style={{
                        color: isActive(item.path) ? "#e74c3c" : "#333",
                        display: "block",
                        padding: "15px 20px",
                        fontSize: "16px",
                        fontWeight: isActive(item.path) ? "600" : "400",
                        borderBottom: "1px solid #f0f0f0",
                        textDecoration: "none",
                      }}
                    >
                      {item.label}
                    </Link>

                    {item.submenu && (
                      <ul
                        style={{
                          listStyle: "none",
                          margin: 0,
                          padding: 0,
                          backgroundColor: "#f8f9fa",
                        }}
                      >
                        {item.submenu.map((subItem) => (
                          <li key={subItem.label}>
                            <Link
                              to={subItem.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              style={{
                                color: isActive(subItem.path)
                                  ? "#e74c3c"
                                  : "#666",
                                display: "block",
                                padding: "12px 40px",
                                fontSize: "14px",
                                textDecoration: "none",
                              }}
                            >
                              {subItem.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}

      {/* Header Spacer */}
      <div style={{ height: "70px" }} />

      {/* CSS for hover effects */}
      <style jsx>{`
        .dropdown:hover,
        li:hover .dropdown {
          opacity: 1 !important;
          visibility: visible !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </>
  );
};

export default Header;
