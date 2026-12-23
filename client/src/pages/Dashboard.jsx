
import { useEffect, useState } from 'react';

import {
  BriefcaseBusiness,
  CalendarDays,
  CheckSquare,
  TrendingUp,
} from 'lucide-react';

import API from '../api';

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [applicationRes, interviewRes, taskRes] =
          await Promise.all([
            API.get('/applications'),
            API.get('/interviews'),
            API.get('/tasks'),
          ]);

        setApplications(applicationRes.data.data);
        setInterviews(interviewRes.data.data);
        setTasks(taskRes.data.data);
      } catch (error) {
        console.error('Dashboard data error:', error);
      }
    };

    fetchDashboardData();
  }, []);

  const upcomingInterviews = interviews.filter(
    (interview) =>
      interview.status === 'Scheduled' &&
      new Date(interview.interviewDate) >= new Date()
  );

  const pendingTasks = tasks.filter(
    (task) => task.status !== 'Completed'
  );

  const offers = applications.filter(
    (application) => application.status === 'Offer'
  );

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your placement preparation overview.</p>
        </div>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <BriefcaseBusiness size={28} />
          <h3>Total Applications</h3>
          <h2>{applications.length}</h2>
        </div>

        <div className="stat-card">
          <CalendarDays size={28} />
          <h3>Upcoming Interviews</h3>
          <h2>{upcomingInterviews.length}</h2>
        </div>

        <div className="stat-card">
          <CheckSquare size={28} />
          <h3>Pending Tasks</h3>
          <h2>{pendingTasks.length}</h2>
        </div>

        <div className="stat-card">
          <TrendingUp size={28} />
          <h3>Offers Received</h3>
          <h2>{offers.length}</h2>
        </div>
      </section>

      <section className="welcome-card">
        <h2>Your placement journey starts here!</h2>
        <p>
          Track your job applications, manage interviews and
          organize your preparation tasks in one place.
        </p>
      </section>
    </main>
  );
}

export default Dashboard;
