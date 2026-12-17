import { NavLink, Outlet } from 'react-router-dom';
import { filterEnabledModules, featureFlags, platformModules } from '../modules';

export function AppShell() {
  const enabledModules = filterEnabledModules(platformModules, featureFlags);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <NavLink className="brand" to="/communities" aria-label="Common Ground home">
            <span className="brand-mark" aria-hidden="true">cg</span>
            <span className="brand-name">common<span>ground</span></span>
          </NavLink>

          <nav className="primary-nav" aria-label="Main navigation">
            <NavLink
              to="/communities"
              className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
            >
              Communities
            </NavLink>
            {enabledModules.map((module) => (
              <NavLink
                key={module.id}
                to={module.path}
                className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
              >
                {module.name}
              </NavLink>
            ))}
          </nav>

          <div className="header-note">
            <span className="status-dot" /> A place to belong
          </div>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="app-footer">
        <span>© {new Date().getFullYear()} Common Ground</span>
        <span>Built for people and communities.</span>
      </footer>
    </div>
  );
}
