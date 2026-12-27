import { Link, NavLink, Outlet } from 'react-router'
import styles from './Layout.module.css'
import ThemeToggle from './ThemeToggle'

function Layout() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to="/" className="h3">
          Chris Sanga
        </Link>
        <ThemeToggle />
        <nav aria-label="Main" className={styles.nav}>
          <NavLink to="/experience">Experience</NavLink>
          <NavLink to="/education">Education</NavLink>
          <NavLink to="/certifications">Certifications</NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p className="small">Built by Chris Sanga with React and AWS</p>
      </footer>
    </div>
  )
}

export default Layout
