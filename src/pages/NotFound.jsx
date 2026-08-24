import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1>404</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>
        Back to Dashboard
      </Link>
    </div>
  );
}