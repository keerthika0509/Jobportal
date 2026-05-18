import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <h2>Smart Job Portal</h2>

      <div>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/jobs">Jobs</Link>
        <Link style={styles.link} to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}
function Home() {
  return (
    <div style={styles.page}>
      <h1>Welcome to Smart Job Portal</h1>
      <p>Find your dream job easily.</p>
    </div>
  );
}
function Jobs() {
  const [jobs] = useState([
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'Google',
      location: 'Chennai'
    },
    {
      id: 2,
      title: 'Backend Developer',
      company: 'Microsoft',
      location: 'Bangalore'
    },
    {
      id: 3,
      title: 'Full Stack Developer',
      company: 'Amazon',
      location: 'Hyderabad'
    }
  ]);
  return (
    <div style={styles.page}>
      <h1>Available Jobs</h1>

      {jobs.map((job) => (
  <div key={job.id} style={styles.card}>
    <h3>{job.title}</h3>
    <p>Company: {job.company}</p>
    <p>Location: {job.location}</p>

    <button
      style={styles.button}
      onClick={() => alert(`Applied for ${job.title}`)}
    >
      Apply Now
    </button>
  </div>
))}
    </div>
  );
}
function Dashboard() {
  return (
    <div style={styles.page}>
      <h1>User Dashboard</h1>

      <div style={styles.card}>
        <h3>Applications</h3>
        <p>You applied for 3 jobs.</p>
      </div>

      <div style={styles.card}>
        <h3>Saved Jobs</h3>
        <p>You saved 5 jobs.</p>
      </div>
    </div>
  );
}
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}const styles = {
  navbar: {
    background: '#222',
    color: 'white',
    padding: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  link: {
    color: 'white',
    textDecoration: 'none',
    marginLeft: '15px'
  },

  page: {
    padding: '20px'
  },
card: {
    border: '1px solid #ddd',
    padding: '20px',
    marginTop: '15px',
    borderRadius: '10px',
    boxShadow: '0 0 5px rgba(0,0,0,0.1)'
  },

  button: {
    background: '#007bff',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '5px',
    cursor: 'pointer'
  }
};

export default App;