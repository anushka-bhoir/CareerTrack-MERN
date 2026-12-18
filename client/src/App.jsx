import { useCallback, useEffect, useState } from "react";

const API = "http://localhost:5000/api";

const emptyForm = {
  company: "",
  role: "",
  status: "Applied",
  appliedDate: new Date().toISOString().slice(0, 10),
  jobLink: "",
  notes: "",
  interviewDate: "",
  interviewRound: "",
  priority: "Medium",
};

const statuses = ["Applied", "Interview", "Offer", "Rejected"];

const emptyStats = {
  total: 0,
  applied: 0,
  interview: 0,
  offer: 0,
  rejected: 0,
};

// API REQUEST FUNCTION
async function request(url, options = {}, token = "") {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || "Request failed");
    error.status = response.status;
    throw error;
  }

  return data;
}

export default function App() {
  // AUTHENTICATION STATES
  const [token, setToken] = useState(
    () => localStorage.getItem("careertrack_token") || ""
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("careertrack_user")) || null;
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  // DASHBOARD STATES
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState(emptyStats);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("newest");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // LOGOUT
  const logout = useCallback((reason = "") => {
    localStorage.removeItem("careertrack_token");
    localStorage.removeItem("careertrack_user");

    setToken("");
    setUser(null);
    setItems([]);
    setStats(emptyStats);
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setMessage("");
    setAuthError(reason);
  }, []);

  // LOGIN AND REGISTER
  async function handleAuth(e) {
    e.preventDefault();

    setAuthError("");

    if (
      !authForm.email.trim() ||
      !authForm.password ||
      (authMode === "register" && !authForm.name.trim())
    ) {
      setAuthError("Please fill in all required fields.");
      return;
    }

    if (authMode === "register" && authForm.password.length < 6) {
      setAuthError("Password must contain at least 6 characters.");
      return;
    }

    setAuthLoading(true);

    try {
      const endpoint =
        authMode === "register" ? "register" : "login";

      const data = await request(`${API}/auth/${endpoint}`, {
        method: "POST",
        body: JSON.stringify({
          ...(authMode === "register"
            ? { name: authForm.name.trim() }
            : {}),
          email: authForm.email.trim().toLowerCase(),
          password: authForm.password,
        }),
      });

      localStorage.setItem("careertrack_token", data.token);
      localStorage.setItem(
        "careertrack_user",
        JSON.stringify(data.user)
      );

      setToken(data.token);
      setUser(data.user);

      setAuthForm({
        name: "",
        email: "",
        password: "",
      });

      setAuthError("");
    } catch (e) {
      setAuthError(e.message);
    } finally {
      setAuthLoading(false);
    }
  }

  // LOAD APPLICATIONS AND STATISTICS
  const loadData = useCallback(async () => {
    if (!token) return;

    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();

      if (search.trim()) {
        params.set("search", search.trim());
      }

      if (filter !== "All") {
        params.set("status", filter);
      }

      const [list, summary] = await Promise.all([
        request(
          `${API}/applications?${params.toString()}`,
          {},
          token
        ),
        request(`${API}/stats`, {}, token),
      ]);

      setItems(list);
      setStats(summary);
    } catch (e) {
      if (e.status === 401) {
        logout("Your session expired. Please log in again.");
        return;
      }

      setError(
        `${e.message}. Please check your backend connection.`
      );
    } finally {
      setLoading(false);
    }
  }, [token, search, filter, logout]);

  useEffect(() => {
    if (token) {
      loadData();
    }
  }, [token, loadData]);

  // FORM HANDLING
  const change = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setForm({
      ...emptyForm,
      appliedDate: new Date().toISOString().slice(0, 10),
    });

    setEditingId(null);
  };

  // ADD OR UPDATE APPLICATION
  async function submit(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!form.company.trim() || !form.role.trim()) {
      setError("Company and role are required.");
      return;
    }

    try {
      const payload = {
        ...form,
        company: form.company.trim(),
        role: form.role.trim(),
        interviewDate: form.interviewDate || null,
      };

      const url = editingId
        ? `${API}/applications/${editingId}`
        : `${API}/applications`;

      await request(
        url,
        {
          method: editingId ? "PUT" : "POST",
          body: JSON.stringify(payload),
        },
        token
      );

      setMessage(
        editingId
          ? "Application updated successfully."
          : "Application added successfully."
      );

      resetForm();
      await loadData();
    } catch (e) {
      if (e.status === 401) {
        logout("Your session expired. Please log in again.");
        return;
      }

      setError(e.message);
    }
  }

  // EDIT APPLICATION
  function edit(item) {
    setEditingId(item._id);

    setForm({
      company: item.company,
      role: item.role,
      status: item.status,
      appliedDate: item.appliedDate
        ? new Date(item.appliedDate).toISOString().slice(0, 10)
        : "",
      jobLink: item.jobLink || "",
      notes: item.notes || "",
      interviewDate: item.interviewDate
        ? new Date(item.interviewDate).toISOString().slice(0, 10)
        : "",
      interviewRound: item.interviewRound || "",
      priority: item.priority || "Medium",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // DELETE APPLICATION
  async function remove(id) {
    if (!window.confirm("Delete this application?")) return;

    setError("");
    setMessage("");

    try {
      await request(
        `${API}/applications/${id}`,
        { method: "DELETE" },
        token
      );

      setMessage("Application deleted successfully.");
      await loadData();
    } catch (e) {
      if (e.status === 401) {
        logout("Your session expired. Please log in again.");
        return;
      }

      setError(e.message);
    }
  }

  // UPCOMING INTERVIEWS
  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const upcomingInterviews = items
    .filter((item) => {
      if (!item.interviewDate || item.status !== "Interview") {
        return false;
      }

      const date = new Date(item.interviewDate)
        .toISOString()
        .slice(0, 10);

      return date >= todayString;
    })
    .sort(
      (a, b) =>
        new Date(a.interviewDate) -
        new Date(b.interviewDate)
    );

  // SORT APPLICATIONS
  const sortedItems = [...items].sort((a, b) => {
    if (sort === "newest") {
      return new Date(b.appliedDate) - new Date(a.appliedDate);
    }

    if (sort === "oldest") {
      return new Date(a.appliedDate) - new Date(b.appliedDate);
    }

    if (sort === "priority") {
      const rank = { High: 3, Medium: 2, Low: 1 };

      return (
        (rank[b.priority] || 2) -
        (rank[a.priority] || 2)
      );
    }

    if (sort === "company") {
      return a.company.localeCompare(b.company);
    }

    return 0;
  });

  // AUTHENTICATION SCREEN
  if (!token) {
    return (
      <div className="app-shell">
        <header className="topbar">
          <div className="brand-mark">CT</div>

          <div>
            <strong>CareerTrack</strong>
            <span>Internship & Job Application Tracker</span>
          </div>
        </header>

        <main>
          <section className="hero">
            <div>
              <p className="eyebrow">
                YOUR NEXT OPPORTUNITY STARTS HERE
              </p>

              <h1>
                Keep your career
                <br />
                <em>moving forward.</em>
              </h1>

              <p className="hero-copy">
                Organize your applications, interviews and offers
                in one simple space.
              </p>
            </div>
          </section>

          <section className="panel auth-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">WELCOME TO CAREERTRACK</p>

                <h2>
                  {authMode === "login"
                    ? "Login to your account"
                    : "Create your account"}
                </h2>
              </div>
            </div>

            <form onSubmit={handleAuth}>
              {authMode === "register" && (
                <label>
                  Full name *
                  <input
                    type="text"
                    value={authForm.name}
                    onChange={(e) =>
                      setAuthForm({
                        ...authForm,
                        name: e.target.value,
                      })
                    }
                    placeholder="Enter your name"
                    maxLength="50"
                    required
                  />
                </label>
              )}

              <label>
                Email address *
                <input
                  type="email"
                  value={authForm.email}
                  onChange={(e) =>
                    setAuthForm({
                      ...authForm,
                      email: e.target.value,
                    })
                  }
                  placeholder="Enter your email"
                  required
                />
              </label>

              <label>
                Password *
                <input
                  type="password"
                  value={authForm.password}
                  onChange={(e) =>
                    setAuthForm({
                      ...authForm,
                      password: e.target.value,
                    })
                  }
                  placeholder="Enter your password"
                  minLength="6"
                  required
                />
              </label>

              {authError && (
                <div className="alert error">{authError}</div>
              )}

              <button
                className="primary"
                type="submit"
                disabled={authLoading}
              >
                {authLoading
                  ? "Please wait..."
                  : authMode === "login"
                    ? "Login"
                    : "Create account"}
              </button>
            </form>

            <p className="auth-switch">
              {authMode === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                className="auth-link"
                onClick={() => {
                  setAuthMode(
                    authMode === "login" ? "register" : "login"
                  );
                  setAuthError("");
                }}
              >
                {authMode === "login" ? "Register" : "Login"}
              </button>
            </p>
          </section>

          <footer>
            CareerTrack · Built with the MERN stack
            <span>Organize today. Celebrate tomorrow. ✦</span>
          </footer>
        </main>
      </div>
    );
  }

  // MAIN DASHBOARD
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark">CT</div>

        <div>
          <strong>CareerTrack</strong>
          <span>Internship & Job Application Tracker</span>
        </div>

        <div className="user-area">
          <span>
            Welcome, {user?.name || "User"}
          </span>

          <button
            type="button"
            className="secondary logout-button"
            onClick={() => logout()}
          >
            Logout
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">
              YOUR NEXT OPPORTUNITY STARTS HERE
            </p>

            <h1>
              Keep your career
              <br />
              <em>moving forward.</em>
            </h1>

            <p className="hero-copy">
              One simple space to organize applications,
              interviews and offers.
            </p>
          </div>

          <div className="hero-art">
            <div className="orbit">✦</div>

            <div className="mini-card">
              <span>APPLICATION STATUS</span>
              <strong>Stay on track</strong>

              <div className="progress">
                <i />
              </div>

              <small>Every opportunity, in one place.</small>
            </div>
          </div>
        </section>

        {/* DASHBOARD STATISTICS */}
        <section className="stats">
          {[
            ["Total Applications", stats.total, "total"],
            ["Applied", stats.applied, "applied"],
            ["Interviews", stats.interview, "interview"],
            ["Offers", stats.offer, "offer"],
            ["Rejected", stats.rejected, "rejected"],
          ].map(([label, value, key]) => (
            <div className={`stat ${key}`} key={key}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </section>

        {/* APPLICATION ANALYTICS */}
        <section className="analytics-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">YOUR PROGRESS</p>
              <h2>Application Overview</h2>
            </div>
          </div>

          <div className="analytics-bar">
            {[
              {
                label: "Applied",
                value: stats.applied,
                color: "#3988bb",
              },
              {
                label: "Interviews",
                value: stats.interview,
                color: "#a17bd1",
              },
              {
                label: "Offers",
                value: stats.offer,
                color: "#37a98c",
              },
              {
                label: "Rejected",
                value: stats.rejected,
                color: "#d47c84",
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  width: `${
                    stats.total
                      ? (item.value / stats.total) * 100
                      : 0
                  }%`,
                  background: item.color,
                }}
                title={`${item.label}: ${item.value}`}
              />
            ))}
          </div>

          <div className="analytics-legend">
            {[
              ["Applied", stats.applied],
              ["Interviews", stats.interview],
              ["Offers", stats.offer],
              ["Rejected", stats.rejected],
            ].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>

        {/* UPCOMING INTERVIEWS */}
        <section className="upcoming-section">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">STAY PREPARED</p>
              <h2>Upcoming Interviews</h2>
            </div>

            <span className="list-icon">📅</span>
          </div>

          {upcomingInterviews.length === 0 ? (
            <p className="no-interviews">
              No upcoming interviews scheduled.
            </p>
          ) : (
            <div className="upcoming-list">
              {upcomingInterviews.map((item) => (
                <div className="upcoming-card" key={item._id}>
                  <div>
                    <strong>{item.company}</strong>
                    <span>{item.role}</span>

                    <small>
                      {new Date(
                        item.interviewDate
                      ).toLocaleDateString()}
                    </small>
                  </div>

                  <div className="upcoming-details">
                    <span>
                      {item.interviewRound ||
                        "Round not specified"}
                    </span>

                    <span
                      className={`priority ${
                        (item.priority || "Medium").toLowerCase()
                      }`}
                    >
                      {item.priority || "Medium"} Priority
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="content-grid">
          {/* APPLICATION FORM */}
          <section className="panel form-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">APPLICATION DETAILS</p>

                <h2>
                  {editingId
                    ? "Edit application"
                    : "Add an application"}
                </h2>
              </div>

              <span className="plus">＋</span>
            </div>

            <form onSubmit={submit}>
              <label>
                Company name *
                <input
                  name="company"
                  value={form.company}
                  onChange={change}
                  placeholder="e.g. Frigga Cloud"
                  maxLength="100"
                  required
                />
              </label>

              <label>
                Job role *
                <input
                  name="role"
                  value={form.role}
                  onChange={change}
                  placeholder="e.g. Software Developer Intern"
                  maxLength="100"
                  required
                />
              </label>

              <div className="form-row">
                <label>
                  Status
                  <select
                    name="status"
                    value={form.status}
                    onChange={change}
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Applied date
                  <input
                    type="date"
                    name="appliedDate"
                    value={form.appliedDate}
                    onChange={change}
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Interview Date
                  <input
                    type="date"
                    name="interviewDate"
                    value={form.interviewDate}
                    onChange={change}
                  />
                </label>

                <label>
                  Interview Round
                  <input
                    type="text"
                    name="interviewRound"
                    value={form.interviewRound}
                    onChange={change}
                    placeholder="e.g. Technical Round 1"
                  />
                </label>
              </div>

              <label>
                Application Priority
                <select
                  name="priority"
                  value={form.priority}
                  onChange={change}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </label>

              <label>
                Job / company link
                <input
                  type="url"
                  name="jobLink"
                  value={form.jobLink}
                  onChange={change}
                  placeholder="https://company.com/careers"
                />
              </label>

              <label>
                Notes
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={change}
                  rows="3"
                  placeholder="Interview details, contact, next steps…"
                  maxLength="1000"
                />
              </label>

              <div className="form-actions">
                <button className="primary" type="submit">
                  {editingId
                    ? "Save changes"
                    : "＋ Add application"}
                </button>

                {editingId && (
                  <button
                    className="secondary"
                    type="button"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* APPLICATION LIST */}
          <section className="panel list-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">YOUR PIPELINE</p>

                <h2>
                  Applications{" "}
                  <span className="count">{items.length}</span>
                </h2>
              </div>

              <span className="list-icon">▤</span>
            </div>

            {/* SEARCH, FILTER AND SORT */}
            <div className="toolbar">
              <input
                aria-label="Search applications"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="⌕ Search company or role…"
              />

              <select
                aria-label="Filter status"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option>All</option>

                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>

              <select
                aria-label="Sort applications"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="priority">
                  High priority first
                </option>
                <option value="company">Company A-Z</option>
              </select>
            </div>

            {error && (
              <div className="alert error">{error}</div>
            )}

            {message && (
              <div className="alert success">{message}</div>
            )}

            {loading ? (
              <div className="empty">
                Loading applications…
              </div>
            ) : items.length === 0 ? (
              <div className="empty">
                <div className="empty-icon">▧</div>

                <strong>No applications found</strong>

                <p>
                  Add your first opportunity or adjust your search.
                </p>
              </div>
            ) : (
              <div className="application-list">
                {sortedItems.map((item) => (
                  <article
                    className="application"
                    key={item._id}
                  >
                    <div className="company-logo">
                      {item.company
                        .trim()
                        .slice(0, 1)
                        .toUpperCase()}
                    </div>

                    <div className="application-info">
                      <strong>{item.role}</strong>
                      <span>{item.company}</span>

                      <small>
                        Applied{" "}
                        {item.appliedDate
                          ? new Date(
                              item.appliedDate
                            ).toLocaleDateString()
                          : "—"}
                      </small>

                      {item.interviewDate && (
                        <small>
                          Interview:{" "}
                          {new Date(
                            item.interviewDate
                          ).toLocaleDateString()}
                        </small>
                      )}

                      {item.interviewRound && (
                        <small>
                          Round: {item.interviewRound}
                        </small>
                      )}

                      <span
                        className={`priority ${
                          (item.priority || "Medium").toLowerCase()
                        }`}
                      >
                        {item.priority || "Medium"} Priority
                      </span>

                      {item.notes && (
                        <p className="notes">{item.notes}</p>
                      )}

                      {item.jobLink && (
                        <a
                          href={item.jobLink}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View job ↗
                        </a>
                      )}
                    </div>

                    <div className="application-actions">
                      <span
                        className={`status ${
                          item.status.toLowerCase()
                        }`}
                      >
                        {item.status}
                      </span>

                      <div>
                        <button
                          type="button"
                          title="Edit"
                          onClick={() => edit(item)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          title="Delete"
                          className="delete"
                          onClick={() => remove(item._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <footer>
          CareerTrack · Built with the MERN stack
          <span>Organize today. Celebrate tomorrow. ✦</span>
        </footer>
      </main>
    </div>
  );
}