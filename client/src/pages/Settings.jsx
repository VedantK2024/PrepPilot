
function Settings() {
  return (
    <main className="dashboard">
      <header className="topbar">
        <h1>Settings</h1>
        <p>Application information and preferences.</p>
      </header>

      <section className="welcome-card">
        <h2>About PrepPilot</h2>
        <p>
          PrepPilot helps students manage their placement preparation
          in one place.
        </p>

        <br />

        <h3>Application Details</h3>
        <p>Application Name: PrepPilot</p>
        <p>Frontend: React.js</p>
        <p>Backend: Node.js and Express.js</p>
        <p>Database: MongoDB</p>
      </section>

      <section className="welcome-card">
        <h2>Features</h2>
        <p>Job Application Tracking</p>
        <p>Interview Management</p>
        <p>Preparation Task Management</p>
        <p>Dashboard Statistics</p>
      </section>
    </main>
  );
}

export default Settings;
