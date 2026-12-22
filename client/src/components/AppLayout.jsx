import { Outlet } from "react-router-dom";

import SidebarNavigation from "./SidebarNavigation";
import Topbar from "./Topbar";

export default function AppLayout() {
  return (
    <div className="app-shell">
      <SidebarNavigation />
      <div className="app-main">
        <Topbar />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
