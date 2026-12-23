
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  CheckSquare,
  Settings,
} from 'lucide-react';

import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">PrepPilot</h2>

      <nav>
        <NavLink to="/" end>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/applications">
          <BriefcaseBusiness size={20} />
          Applications
        </NavLink>

        <NavLink to="/interviews">
  <CalendarDays size={20} />
  Interviews
</NavLink>

        <NavLink to="/tasks">
  <CheckSquare size={20} />
  Tasks
</NavLink>

       <NavLink to="/settings">
  <Settings size={20} />
  Settings
</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
