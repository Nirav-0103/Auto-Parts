import React, { useState, useEffect } from "react";

const Account = () => {
  const [currentView, setCurrentView] = useState("login");
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [errors, setErrors] = useState({});

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [socialTitle, setSocialTitle] = useState("Mr");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [offers, setOffers] = useState(false);
  const [dataPrivacy, setDataPrivacy] = useState(false);

  // Item form states
  const [partName, setPartName] = useState("");
  const [partNumber, setPartNumber] = useState("");
  const [partPrice, setPartPrice] = useState("");
  const [partCategory, setPartCategory] = useState("");
  const [partDescription, setPartDescription] = useState("");
  const [editingItem, setEditingItem] = useState(null);

  // Storage states
  const [storedToken, setStoredToken] = useState(null);
  const [storedUser, setStoredUser] = useState(null);

  // Icon components
  const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
  );

  const AlertIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
    </svg>
  );

  useEffect(() => {
    if (storedToken && storedUser) {
      setUser(storedUser);
      setCurrentView("dashboard");
    }
  }, [storedToken, storedUser]);

  useEffect(() => {
    let filtered = [...items];

    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          (item.title || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.description || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (item.category || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (item.partNumber || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    filtered.sort((a, b) => {
      switch (sortOrder) {
        case "newest":
          return (
            new Date(b.created_at || Date.now()) -
            new Date(a.created_at || Date.now())
          );
        case "oldest":
          return (
            new Date(a.created_at || Date.now()) -
            new Date(b.created_at || Date.now())
          );
        case "title":
          return (a.title || "").localeCompare(b.title || "");
        case "price":
          return (parseFloat(b.price) || 0) - (parseFloat(a.price) || 0);
        default:
          return 0;
      }
    });

    setFilteredItems(filtered);
  }, [items, searchTerm, sortOrder]);

  const showMessage = (text, type) => {
    setMessage({ text, type: type || "info" });
    setTimeout(() => setMessage({ text: "", type: "" }), 5000);
  };

  const clearForms = () => {
    setEmail("");
    setPassword("");
    setUsername("");
    setFirstName("");
    setLastName("");
    setConfirmPassword("");
    setForgotEmail("");
    setBirthdate("");
    setSocialTitle("Mr");
    setAgreeTerms(false);
    setNewsletter(false);
    setOffers(false);
    setDataPrivacy(false);
    setPartName("");
    setPartNumber("");
    setPartPrice("");
    setPartCategory("");
    setPartDescription("");
    setEditingItem(null);
    setErrors({});
  };

  const handleLogin = async () => {
    const newErrors = {};
    if (!email || !email.includes("@")) {
      newErrors.email = "Please enter a valid email";
    }
    if (!password) {
      newErrors.password = "Password is required";
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      setLoading(true);
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (email === "demo@example.com" && password === "demo123") {
            resolve();
          } else {
            reject(
              new Error("Invalid credentials. Use demo@example.com / demo123")
            );
          }
        }, 1000);
      });

      const userData = {
        id: 1,
        username: "Demo User",
        email: email,
      };

      setStoredToken("demo-token-123");
      setStoredUser(userData);
      setUser(userData);
      setCurrentView("dashboard");
      showMessage("Welcome back! Login successful.", "success");
      clearForms();
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    const newErrors = {};
    if (!firstName) newErrors.firstName = "First name is required";
    if (!lastName) newErrors.lastName = "Last name is required";
    if (!email || !email.includes("@"))
      newErrors.email = "Please enter a valid email";
    if (!password || password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!agreeTerms)
      newErrors.agreeTerms = "You must agree to the terms and conditions";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      showMessage(
        "Registration successful! Please login to continue.",
        "success"
      );
      setCurrentView("login");
      clearForms();
    } catch (error) {
      showMessage("Registration failed. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const newErrors = {};
    if (!forgotEmail || !forgotEmail.includes("@")) {
      newErrors.forgotEmail = "Please enter a valid email address";
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      showMessage(
        "Password reset instructions sent! Check your email.",
        "success"
      );
      setCurrentView("login");
      clearForms();
    } catch (error) {
      showMessage("Failed to send reset instructions.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setStoredToken(null);
    setStoredUser(null);
    setUser(null);
    setItems([]);
    setFilteredItems([]);
    setCurrentView("login");
    clearForms();
    showMessage("Successfully logged out. Come back soon!", "success");
  };

  const MessageAlert = () => {
    if (!message.text) return null;

    const alertStyles = {
      position: "fixed",
      top: "20px",
      right: "20px",
      padding: "16px 20px",
      borderRadius: "4px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      zIndex: 9999,
      maxWidth: "400px",
      fontSize: "14px",
      fontWeight: "500",
      backgroundColor:
        message.type === "success"
          ? "#d4edda"
          : message.type === "error"
          ? "#f8d7da"
          : "#d1ecf1",
      color:
        message.type === "success"
          ? "#155724"
          : message.type === "error"
          ? "#721c24"
          : "#0c5460",
      border: `1px solid ${
        message.type === "success"
          ? "#c3e6cb"
          : message.type === "error"
          ? "#f5c6cb"
          : "#bee5eb"
      }`,
    };

    return (
      <div style={alertStyles}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {message.type === "success" ? <CheckIcon /> : <AlertIcon />}
          <span>{message.text}</span>
        </div>
      </div>
    );
  };

  // Common styles
  const pageStyle = {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    fontFamily: "Arial, sans-serif",
    color: "#333",
    padding: "20px 0",
  };

  const breadcrumbStyle = {
    maxWidth: "600px",
    margin: "0 auto 20px",
    fontSize: "14px",
    color: "#666",
  };

  const containerStyle = {
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
  };

  const headerStyle = {
    backgroundColor: "#fff",
    padding: "30px 40px",
    textAlign: "center",
    borderBottom: "1px solid #eee",
  };

  const formStyle = {
    padding: "40px",
  };

  const fieldGroupStyle = {
    marginBottom: "20px",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "8px",
  };

  const inputStyle = (hasError = false) => ({
    width: "100%",
    padding: "12px 16px",
    border: `1px solid ${hasError ? "#dc3545" : "#ddd"}`,
    borderRadius: "4px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#f8f9fa",
  });

  const radioGroupStyle = {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  };

  const checkboxStyle = {
    marginBottom: "15px",
    fontSize: "14px",
    color: "#666",
  };

  const buttonStyle = (color = "primary", disabled = false) => ({
    backgroundColor: disabled
      ? "#6c757d"
      : color === "primary"
      ? "#dc3545"
      : "#007bff",
    color: "white",
    padding: "12px 30px",
    border: "none",
    borderRadius: "4px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: disabled ? "not-allowed" : "pointer",
    textTransform: "uppercase",
    opacity: disabled ? 0.6 : 1,
  });

  const linkStyle = {
    color: "#dc3545",
    textDecoration: "none",
    fontSize: "14px",
  };

  // Login view
  if (currentView === "login") {
    return (
      <div style={pageStyle}>
        <MessageAlert />
        <div style={breadcrumbStyle}>
          <span>Home</span> / <span>Log in to your account</span>
        </div>

        <div style={containerStyle}>
          <div style={headerStyle}>
            <h1
              style={{
                fontSize: "28px",
                margin: "0 0 10px 0",
                fontWeight: "normal",
              }}
            >
              Log in to your account
            </h1>
          </div>

          <div style={formStyle}>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                style={inputStyle(errors.email)}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=""
              />
              {errors.email && (
                <div
                  style={{
                    color: "#dc3545",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.email}
                </div>
              )}
            </div>

            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  style={{
                    ...inputStyle(errors.password),
                    paddingRight: "50px",
                  }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder=""
                />
                <button
                  type="button"
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "#6c757d",
                    color: "white",
                    border: "none",
                    padding: "4px 8px",
                    borderRadius: "3px",
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  SHOW
                </button>
              </div>
              {errors.password && (
                <div
                  style={{
                    color: "#dc3545",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.password}
                </div>
              )}
            </div>

            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <a
                href="#"
                style={linkStyle}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView("forgot-password");
                  clearForms();
                }}
              >
                Forgot your password?
              </a>
            </div>

            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <button
                onClick={handleLogin}
                disabled={loading}
                style={buttonStyle("primary", loading)}
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
            </div>

            <div style={{ textAlign: "center" }}>
              <span style={{ color: "#666" }}>No account? </span>
              <a
                href="#"
                style={linkStyle}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView("register");
                  clearForms();
                }}
              >
                Create one here
              </a>
            </div>

            <div
              style={{
                marginTop: "20px",
                padding: "15px",
                backgroundColor: "#fff3cd",
                borderRadius: "4px",
                border: "1px solid #ffeaa7",
              }}
            >
              <strong>Demo Credentials:</strong>
              <br />
              Email: demo@example.com
              <br />
              Password: demo123
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Forgot Password view
  if (currentView === "forgot-password") {
    return (
      <div style={pageStyle}>
        <MessageAlert />
        <div style={breadcrumbStyle}>
          <span>Home</span> / <span>Forgot your password</span>
        </div>

        <div style={containerStyle}>
          <div style={headerStyle}>
            <h1
              style={{
                fontSize: "28px",
                margin: "0 0 10px 0",
                fontWeight: "normal",
              }}
            >
              Forgot your password
            </h1>
            <div style={{ fontSize: "14px", color: "#666", marginTop: "10px" }}>
              Enter your email address and we'll send you instructions to reset
              your password.
            </div>
          </div>

          <div style={formStyle}>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Email address</label>
              <input
                type="email"
                style={inputStyle(errors.forgotEmail)}
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="Enter your email address"
              />
              {errors.forgotEmail && (
                <div
                  style={{
                    color: "#dc3545",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.forgotEmail}
                </div>
              )}
            </div>

            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <button
                onClick={handleForgotPassword}
                disabled={loading}
                style={buttonStyle("primary", loading)}
              >
                {loading ? "Sending..." : "Send Reset Instructions"}
              </button>
            </div>

            <div style={{ textAlign: "center" }}>
              <a
                href="#"
                style={linkStyle}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView("login");
                  clearForms();
                }}
              >
                ← Back to login
              </a>
            </div>

            <div
              style={{
                marginTop: "20px",
                padding: "15px",
                backgroundColor: "#e7f3ff",
                borderRadius: "4px",
                border: "1px solid #b3d9ff",
              }}
            >
              <strong>Demo Note:</strong>
              <br />
              This will simulate sending a reset email. In a real application,
              you would receive an email with reset instructions.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Register view
  if (currentView === "register") {
    return (
      <div style={pageStyle}>
        <MessageAlert />
        <div style={breadcrumbStyle}>
          <span>Home</span> / <span>Create an account</span>
        </div>

        <div style={containerStyle}>
          <div style={headerStyle}>
            <h1
              style={{
                fontSize: "28px",
                margin: "0 0 10px 0",
                fontWeight: "normal",
              }}
            >
              Create an account
            </h1>
            <div style={{ fontSize: "14px", color: "#666" }}>
              Already have an account?{" "}
              <a
                href="#"
                style={linkStyle}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView("login");
                  clearForms();
                }}
              >
                Log in instead!
              </a>
            </div>
          </div>

          <div style={formStyle}>
            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Social title</label>
              <div style={radioGroupStyle}>
                <label
                  style={{
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <input
                    type="radio"
                    value="Mr"
                    checked={socialTitle === "Mr"}
                    onChange={(e) => setSocialTitle(e.target.value)}
                  />
                  Mr.
                </label>
                <label
                  style={{
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <input
                    type="radio"
                    value="Mrs"
                    checked={socialTitle === "Mrs"}
                    onChange={(e) => setSocialTitle(e.target.value)}
                  />
                  Mrs.
                </label>
              </div>
            </div>

            <div style={fieldGroupStyle}>
              <label style={labelStyle}>First name</label>
              <input
                type="text"
                style={inputStyle(errors.firstName)}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <div
                style={{ fontSize: "12px", color: "#666", marginTop: "4px" }}
              >
                Only letters and the dot (.) character, followed by a space, are
                allowed.
              </div>
              {errors.firstName && (
                <div
                  style={{
                    color: "#dc3545",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.firstName}
                </div>
              )}
            </div>

            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Last name</label>
              <input
                type="text"
                style={inputStyle(errors.lastName)}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              <div
                style={{ fontSize: "12px", color: "#666", marginTop: "4px" }}
              >
                Only letters and the dot (.) character, followed by a space, are
                allowed.
              </div>
              {errors.lastName && (
                <div
                  style={{
                    color: "#dc3545",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.lastName}
                </div>
              )}
            </div>

            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                style={inputStyle(errors.email)}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <div
                  style={{
                    color: "#dc3545",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.email}
                </div>
              )}
            </div>

            <div style={fieldGroupStyle}>
              <label style={labelStyle}>Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  style={{
                    ...inputStyle(errors.password),
                    paddingRight: "50px",
                  }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "#6c757d",
                    color: "white",
                    border: "none",
                    padding: "4px 8px",
                    borderRadius: "3px",
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  SHOW
                </button>
              </div>
              {errors.password && (
                <div
                  style={{
                    color: "#dc3545",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.password}
                </div>
              )}
            </div>

            <div style={fieldGroupStyle}>
              <label style={labelStyle}>
                Birthdate{" "}
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "normal",
                    color: "#999",
                  }}
                >
                  Optional
                </span>
              </label>
              <input
                type="text"
                style={inputStyle()}
                value={birthdate}
                onChange={(e) => setBirthdate(e.target.value)}
                placeholder="MM/DD/YYYY"
              />
              <div
                style={{ fontSize: "12px", color: "#666", marginTop: "4px" }}
              >
                (E.g.: 05/31/1970)
              </div>
            </div>

            <div style={checkboxStyle}>
              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                }}
              >
                <input
                  type="checkbox"
                  checked={offers}
                  onChange={(e) => setOffers(e.target.checked)}
                  style={{ marginTop: "2px" }}
                />
                <span>Receive offers from our partners</span>
              </label>
            </div>

            <div style={checkboxStyle}>
              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                }}
              >
                <input
                  type="checkbox"
                  checked={dataPrivacy}
                  onChange={(e) => setDataPrivacy(e.target.checked)}
                  style={{ marginTop: "2px" }}
                />
                <div>
                  <div style={{ fontWeight: "600", marginBottom: "4px" }}>
                    Customer data privacy
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "1.4" }}>
                    The personal data you provide is used to answer queries,
                    process orders or allow access to specific information. You
                    have the right to modify and delete all the personal
                    information found in the "My Account" page.
                  </div>
                </div>
              </label>
            </div>

            <div style={checkboxStyle}>
              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                }}
              >
                <input
                  type="checkbox"
                  checked={newsletter}
                  onChange={(e) => setNewsletter(e.target.checked)}
                  style={{ marginTop: "2px" }}
                />
                <span>Sign up for our newsletter</span>
              </label>
            </div>

            <div style={checkboxStyle}>
              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                }}
              >
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  style={{ marginTop: "2px" }}
                />
                <span>
                  I agree to the terms and conditions and the privacy policy
                </span>
              </label>
              {errors.agreeTerms && (
                <div
                  style={{
                    color: "#dc3545",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.agreeTerms}
                </div>
              )}
            </div>

            <div style={{ textAlign: "center", marginTop: "30px" }}>
              <button
                onClick={handleRegister}
                disabled={loading}
                style={buttonStyle("primary", loading)}
              >
                {loading ? "Creating..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard view
  if (currentView === "dashboard") {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f5f5f5",
          padding: "20px",
        }}
      >
        <MessageAlert />
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h1 style={{ margin: 0 }}>
                Welcome, {user?.username || user?.email}
              </h1>
              <button onClick={handleLogout} style={buttonStyle("primary")}>
                Logout
              </button>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <h2>Dashboard</h2>
            <p>
              You have successfully logged in! This is your dashboard where you
              can manage your account and access various features.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default Account;
