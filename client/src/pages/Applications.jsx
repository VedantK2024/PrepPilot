
import { useEffect, useState } from 'react';
import API from '../api';

function Applications() {
  const [applications, setApplications] = useState([]);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('Applied');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const fetchApplications = async () => {
    try {
      const response = await API.get('/applications');
      setApplications(response.data.data);
      setError('');
    } catch (err) {
      setError('Unable to load applications.');
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) {
  setError('Company name and job role are required.');
  return;
}

    try {
      await API.post('/applications', {
        company,
        role,
        status,
        notes,
      });

      setCompany('');
      setRole('');
      setStatus('Applied');
      setNotes('');
      fetchApplications();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add application.');
    }
  };

 const handleDelete = async (id) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this application?'
  );

  if (!confirmed) return;

  try {
    await API.delete(`/applications/${id}`);
    fetchApplications();
  } catch (err) {
    setError('Unable to delete application.');
  }
};

  const handleStatusChange = async (id, newStatus) => {
    try {
      await API.put(`/applications/${id}`, {
        status: newStatus,
      });
      fetchApplications();
    } catch (err) {
      setError('Unable to update application status.');
    }
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <h1>Applications</h1>
        <p>Manage and track your job applications.</p>
      </header>

      <section className="welcome-card">
        <h2>Add New Application</h2>

        <form onSubmit={handleSubmit} className="application-form">
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => {
  setCompany(e.target.value);
  setError('');
}}
            required
          />

          <input
            type="text"
            placeholder="Job Role"
            value={role}
           onChange={(e) => {
  setRole(e.target.value);
  setError('');
}}
            required
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>

          <textarea
            placeholder="Notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <button type="submit">Add Application</button>
        </form>
      </section>

      {error && <p className="error-message">{error}</p>}

      <section className="welcome-card">
        <h2>Your Applications ({applications.length})</h2>

        {applications.length === 0 ? (
          <p>No applications found.</p>
        ) : (
          <div className="application-list">
            {applications.map((application) => (
              <div className="application-item" key={application._id}>
                <div>
                  <h3>{application.company}</h3>
                  <p>{application.role}</p>
                  <p>Status: {application.status}</p>
                  <p>{application.notes}</p>
                </div>

                <div className="application-actions">
                  <select
                    value={application.status}
                    onChange={(e) =>
                      handleStatusChange(application._id, e.target.value)
                    }
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete(application._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Applications;
