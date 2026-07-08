import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/api/health')
      .then((response) => response.json())
      .then((data) => setHealth(data))
      .catch(() => setError('Unable to reach backend API.'));
  }, []);

  return (
    <main className="container py-5">
      <section className="row align-items-center g-5">
        <div className="col-lg-7">
          <p className="text-uppercase fw-semibold text-primary">OctoFit Tracker</p>
          <h1 className="display-4 fw-bold mb-3">Track every workout, team win, and milestone.</h1>
          <p className="lead text-muted mb-4">
            A modern multi-tier fitness application for logging activity, building teams,
            and staying motivated with a live leaderboard.
          </p>
          <div className="d-flex gap-3">
            <a className="btn btn-primary btn-lg" href="http://localhost:8000/api/health" target="_blank" rel="noreferrer">
              Check API health
            </a>
            <a className="btn btn-outline-secondary btn-lg" href="https://react.dev/" target="_blank" rel="noreferrer">
              Learn React 19
            </a>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="h4 mb-3">Live app status</h2>
              {error ? (
                <p className="text-danger">{error}</p>
              ) : health ? (
                <div>
                  <p className="fw-semibold mb-1">{health.message}</p>
                  <p className="text-muted mb-0">Status: {health.status}</p>
                </div>
              ) : (
                <p className="text-muted">Connecting to backend…</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
