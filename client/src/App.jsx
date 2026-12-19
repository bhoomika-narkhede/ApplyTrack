
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [companyName, setCompanyName] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Applied");
  const [editingId, setEditingId] = useState(null);

  const API_URL = "http://localhost:5000/api/applications";

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
  setIsLoading(true);
  setError(null);

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch applications");
    }

    const data = await response.json();
    setApplications(data);

  } catch (error) {
    console.error("Error fetching applications:", error);
    setError(error.message);

  } finally {
    setIsLoading(false);
  }
};

  const addApplication = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          jobRole,
          location,
          status
        })
      });

      if (!response.ok) {
        throw new Error("Could not add application");
      }

      setCompanyName("");
      setJobRole("");
      setLocation("");
      setStatus("Applied");
      fetchApplications();
    } catch (error) {
  setError(error.message);
}
  };

  const deleteApplication = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this application?"
  );

  if (!confirmDelete) {
    return;
  }

  setError(null);

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Failed to delete application");
    }

    await fetchApplications();

  } catch (error) {
    setError(error.message);
  }
};
const handleEdit = (application) => {
  setEditingId(application._id);
  setCompanyName(application.companyName);
  setJobRole(application.jobRole);
  setLocation(application.location);
  setStatus(application.status);
};
const updateApplication = async (e) => {
  e.preventDefault();
  setError(null);

  try {
    const response = await fetch(`${API_URL}/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        companyName,
        jobRole,
        location,
        status
      })
    });

    if (!response.ok) {
      throw new Error("Could not update application");
    }

    setEditingId(null);
    setCompanyName("");
    setJobRole("");
    setLocation("");
    setStatus("Applied");

    await fetchApplications();

  } catch (error) {
    setError(error.message);
  }
};
const cancelEdit = () => {
  setEditingId(null);
  setCompanyName("");
  setJobRole("");
  setLocation("");
  setStatus("Applied");
  setError(null);
};


const filteredApplications = applications.filter((application) => {
  const matchesSearch = application.companyName
    ? application.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    : true;

  const matchesStatus =
    filterStatus === "All" || application.status === filterStatus;

  return matchesSearch && matchesStatus;
});

const totalApplications = filteredApplications.length;

const appliedCount = filteredApplications.filter(
  (app) => app.status === "Applied"
).length;

const interviewCount = filteredApplications.filter(
  (app) => app.status === "Interview"
).length;

const selectedCount = filteredApplications.filter(
  (app) => app.status === "Selected"
).length;

const rejectedCount = filteredApplications.filter(
  (app) => app.status === "Rejected"
).length;
  return (
    <div className="app-container">
      <header>
        <h1>ApplyTrack</h1>
        <p>Your personal job application tracker</p>
      </header>

      <main>
        <section className="stats-container">
  <div className="stat-card">
    <h3>Total Applications</h3>
    <p>{totalApplications}</p>
  </div>

  <div className="stat-card">
    <h3>Applied</h3>
    <p>{appliedCount}</p>
  </div>

  <div className="stat-card">
    <h3>Interviews</h3>
    <p>{interviewCount}</p>
  </div>

  <div className="stat-card">
    <h3>Selected</h3>
    <p>{selectedCount}</p>
   </div>
    <div className="stat-card">
  <h3>Rejected</h3>
  <p>{rejectedCount}</p>
</div>
</section>
        <section className="form-section">
          <h2>{editingId !== null ? "Edit Application" : "Add New Application"}</h2>

          <form onSubmit={editingId !== null ? updateApplication : addApplication}>
            <input
              type="text"
              placeholder="Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Job Role"
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>

            <button type="submit">
  {editingId !== null ? "Update Application" : "Add Application"}
</button>

{editingId !== null && (
  <button type="button" onClick={cancelEdit}>
    Cancel
  </button>
)}
          </form>
        </section>

        <section className="applications-section">
  <h2>My Applications ({filteredApplications.length})</h2>
  <input
  type="text"
  placeholder="Search by company name..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
<select
  value={filterStatus}
  onChange={(e) => setFilterStatus(e.target.value)}
>
  <option value="All">All Statuses</option>
  <option value="Applied">Applied</option>
  <option value="Interview">Interview</option>
  <option value="Selected">Selected</option>
  <option value="Rejected">Rejected</option>
</select>
  {isLoading ? (
    <p className="loading">Loading applications...</p>
  ) : error ? (
    <p className="error-message">{error}</p>
  ) : filteredApplications.length === 0 ? (
  <p>
    {searchTerm
      ? "No matching applications found."
      : "No applications added yet."}
  </p>
) : 
  filteredApplications.map((application) => ( (
      <div className="application-card" key={application._id}>
        <div>
          <h3>{application.companyName}</h3>
          <p>{application.jobRole}</p>
          <p>{application.location}</p>
          <span className="status">{application.status}</span>
        </div>

        <div className="card-actions">
  <button
    className="edit-button"
    onClick={() => handleEdit(application)}
  >
    Edit
  </button>

  <button
    className="delete-button"
    onClick={() => deleteApplication(application._id)}
  >
    Delete
  </button>
</div>
      </div>
    ))
  )}
</section>
      </main>
    </div>
  );
}

export default App;
