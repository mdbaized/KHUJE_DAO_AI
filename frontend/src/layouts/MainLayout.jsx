import { Link, Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand">
          KHUJE DAO AI
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
