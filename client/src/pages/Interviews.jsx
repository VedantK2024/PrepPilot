
import { useEffect, useState } from 'react';
import API from '../api';

function Interviews() {
  const [interviews, setInterviews] = useState([]);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewType, setInterviewType] = useState('Technical');
  const [status, setStatus] = useState('Scheduled');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const fetchInterviews = async () => {
    try {
      const response = await API.get('/interviews');
      setInterviews(response.data.data);
      setError('');
    } catch (err) {
      setError('Unable to load interviews.');
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim() || !interviewDate) {
  setError('Company, job role and interview date are required.');
  return;
}

    try {
      await API.post('/interviews', {
        company,
        role,
        interviewDate,
        interviewType,
        status,
        notes,
      });

      setCompany('');
      setRole('');
      setInterviewDate('');
      setInterviewType('Technical');
      setStatus('Scheduled');
      setNotes('');

      fetchInterviews();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add interview.');
    }
  };

 const handleDelete = async (id) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this interview?'
  );

  if (!confirmed) return;

  try {
    await API.delete(`/interviews/${id}`);
    fetchInterviews();
  } catch (err) {
    setError('Unable to delete interview.');
  }
};
  const handleStatusChange = async (id, newStatus) => {
    try {
      await API.put(`/interviews/${id}`, {
        status: newStatus,
      });
      fetchInterviews();
    } catch (err) {
      setError('Unable to update interview status.');
    }
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <h1>Interviews</h1>
        <p>Schedule and manage your interviews.</p>
      </header>

      <section className="welcome-card">
        <h2>Add New Interview</h2>

        <form onSubmit={handleSubmit} className="application-form">
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Job Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          />

          <input
            type="datetime-local"
            value={interviewDate}
            onChange={(e) => setInterviewDate(e.target.value)}
            required
          />

          <select
            value={interviewType}
            onChange={(e) => setInterviewType(e.target.value)}
          >
            <option value="Technical">Technical</option>
            <option value="HR">HR</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <textarea
            placeholder="Interview Notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <button type="submit">Add Interview</button>
        </form>
      </section>

      {error && <p className="error-message">{error}</p>}

      <section className="welcome-card">
        <h2>Your Interviews ({interviews.length})</h2>

        {interviews.length === 0 ? (
          <p>No interviews found.</p>
        ) : (
          <div className="application-list">
            {interviews.map((interview) => (
              <div className="application-item" key={interview._id}>
                <div>
                  <h3>{interview.company}</h3>
                  <p>{interview.role}</p>
                  <p>
                    Date: {new Date(interview.interviewDate).toLocaleString()}
                  </p>
                  <p>Type: {interview.interviewType}</p>
                  <p>Status: {interview.status}</p>
                  <p>{interview.notes}</p>
                </div>

                <div className="application-actions">
                  <select
                    value={interview.status}
                    onChange={(e) =>
                      handleStatusChange(interview._id, e.target.value)
                    }
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete(interview._id)}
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

export default Interviews;
