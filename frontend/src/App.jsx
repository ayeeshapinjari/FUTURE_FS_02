
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/leads";

function App() {
  const [leads, setLeads] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [source, setSource] = useState("");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get leads from MongoDB
  useEffect(() => {
    async function fetchLeads() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch leads");
        }

        const data = await response.json();
        setLeads(data);
      } catch (error) {
        setError("Unable to connect to backend. Please check server.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchLeads();
  }, []);

  // Add new lead
  async function addLead(e) {
    e.preventDefault();

    const newLead = {
      name,
      email,
      source,
      status: "New",
      notes: "",
      followUpDate: "",
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newLead),
      });

      if (!response.ok) {
        throw new Error("Failed to add lead");
      }

      const savedLead = await response.json();

      setLeads((previousLeads) => [savedLead, ...previousLeads]);

      setName("");
      setEmail("");
      setSource("");
      setError("");
    } catch (error) {
      setError("Unable to add lead.");
      console.error(error);
    }
  }

  // Update lead details
  async function updateLead(id, updatedData) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error("Failed to update lead");
      }

      const updatedLead = await response.json();

      setLeads((previousLeads) =>
        previousLeads.map((lead) =>
          lead._id === id ? updatedLead : lead
        )
      );

      setError("");
    } catch (error) {
      setError("Unable to update lead.");
      console.error(error);
    }
  }

  // Update status
  function updateStatus(id, newStatus) {
    updateLead(id, { status: newStatus });
  }

  // Update notes
  function updateNotes(id, newNotes) {
    setLeads((previousLeads) =>
      previousLeads.map((lead) =>
        lead._id === id ? { ...lead, notes: newNotes } : lead
      )
    );

    updateLead(id, { notes: newNotes });
  }

  // Update follow-up date
  function updateFollowUpDate(id, newDate) {
    setLeads((previousLeads) =>
      previousLeads.map((lead) =>
        lead._id === id
          ? { ...lead, followUpDate: newDate }
          : lead
      )
    );

    updateLead(id, { followUpDate: newDate });
  }

  // Delete lead
  async function deleteLead(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this lead?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete lead");
      }

      setLeads((previousLeads) =>
        previousLeads.filter((lead) => lead._id !== id)
      );

      setError("");
    } catch (error) {
      setError("Unable to delete lead.");
      console.error(error);
    }
  }

  // Search leads
  const filteredLeads = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <h1>Mini CRM Dashboard</h1>
      <p>Welcome to Lead Management System</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="cards">
        <div className="card">
          <h3>Total Leads</h3>
          <h2>{leads.length}</h2>
        </div>

        <div className="card">
          <h3>New Leads</h3>
          <h2>{leads.filter((l) => l.status === "New").length}</h2>
        </div>

        <div className="card">
          <h3>Contacted</h3>
          <h2>{leads.filter((l) => l.status === "Contacted").length}</h2>
        </div>

        <div className="card">
          <h3>Converted</h3>
          <h2>{leads.filter((l) => l.status === "Converted").length}</h2>
        </div>
      </div>

      <h2 className="table-heading">Add New Lead</h2>

      <form className="lead-form" onSubmit={addLead}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Lead Source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          required
        />

        <button type="submit">Add Lead</button>
      </form>

      <h2 className="table-heading">Recent Leads</h2>

      <input
        type="text"
        className="search-input"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Loading leads...</p>
      ) : (
        <>
          <table className="leads-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Source</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Follow-up Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead._id}>
                  <td>{lead._id.slice(-6)}</td>
                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.source}</td>

                  <td>
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        updateStatus(lead._id, e.target.value)
                      }
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Converted">Converted</option>
                    </select>
                  </td>

                  <td>
                    <input
                      type="text"
                      placeholder="Enter notes"
                      value={lead.notes || ""}
                      onChange={(e) =>
                        updateNotes(lead._id, e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="date"
                      value={lead.followUpDate || ""}
                      onChange={(e) =>
                        updateFollowUpDate(lead._id, e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteLead(lead._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLeads.length === 0 && <p>No leads found.</p>}
        </>
      )}
    </div>
  );
}

export default App;
