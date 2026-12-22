import { NavLink } from "react-router-dom";

export default function SidebarNavigation() {
  return (
    <aside className="sidebar">
      <NavLink className="brand" to="/" aria-label="Text to Learn home">
        <span className="brand-mark">TL</span>
        <span>Text to Learn</span>
      </NavLink>
      <nav className="side-nav" aria-label="Primary navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
      </nav>
    </aside>
  );
}
