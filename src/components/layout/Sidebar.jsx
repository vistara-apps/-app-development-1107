    import { NavLink } from 'react-router-dom'
    import { LayoutGrid, Users, Sparkles, ClipboardList, Cog } from 'lucide-react'

    const NavItem = ({ to, icon: Icon, label }) => (
      <NavLink
        to={to}
        className={({ isActive }) =>
          `flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
            isActive ? 'bg-primary text-white' : 'text-textSecondary hover:bg-surface hover:text-textPrimary'
          }`
        }
      >
        <Icon size={16} />
        <span>{label}</span>
      </NavLink>
    )

    export function LayoutSidebar() {
      return (
        <aside className="hidden md:block">
          <div className="card p-3">
            <div className="text-xs uppercase tracking-wide text-textSecondary px-2 pb-2">Navigate</div>
            <div className="space-y-1">
              <NavItem to="/" icon={LayoutGrid} label="Dashboard" />
              <NavItem to="/marketplace" icon={Users} label="Marketplace" />
              <NavItem to="/ai-match" icon={Sparkles} label="AI Match" />
              <NavItem to="/campaigns" icon={ClipboardList} label="Campaigns" />
              <NavItem to="/settings" icon={Cog} label="Settings" />
            </div>
          </div>
        </aside>
      )
    }