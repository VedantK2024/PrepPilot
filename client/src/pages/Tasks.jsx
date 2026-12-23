
import { useEffect, useState } from 'react';
import API from '../api';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Pending');
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await API.get('/tasks');
      setTasks(response.data.data);
      setError('');
    } catch (err) {
      setError('Unable to load tasks.');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
  setError('Task title is required.');
  return;
}


    try {
      await API.post('/tasks', {
        title,
        description,
        dueDate: dueDate || undefined,
        priority,
        status,
      });

      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('Medium');
      setStatus('Pending');

      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add task.');
    }
  };
const handleDelete = async (id) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this task?'
  );

  if (!confirmed) return;

  try {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  } catch (err) {
    setError('Unable to delete task.');
  }
};

  const handleStatusChange = async (id, newStatus) => {
    try {
      await API.put(`/tasks/${id}`, {
        status: newStatus,
      });
      fetchTasks();
    } catch (err) {
      setError('Unable to update task status.');
    }
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <h1>Tasks</h1>
        <p>Organize your placement preparation activities.</p>
      </header>

      <section className="welcome-card">
        <h2>Add New Task</h2>

        <form onSubmit={handleSubmit} className="application-form">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="datetime-local"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <button type="submit">Add Task</button>
        </form>
      </section>

      {error && <p className="error-message">{error}</p>}

      <section className="welcome-card">
        <h2>Your Tasks ({tasks.length})</h2>

        {tasks.length === 0 ? (
          <p>No tasks found.</p>
        ) : (
          <div className="application-list">
            {tasks.map((task) => (
              <div className="application-item" key={task._id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                  <p>Priority: {task.priority}</p>
                  <p>
                    Due Date: {task.dueDate
                      ? new Date(task.dueDate).toLocaleString()
                      : 'Not set'}
                  </p>
                  <p>Status: {task.status}</p>
                </div>

                <div className="application-actions">
                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task._id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete(task._id)}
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

export default Tasks;
