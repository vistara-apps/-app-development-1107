    import { Link, NavLink } from 'react-router-dom'
    import { Search, Rocket, LineChart, Users, Settings } from 'lucide-react'

    export function LayoutHeader() {
      return (
        <header className="w-full border-b bg-white/90 backdrop-blur sticky top-0 z-30">
          <div className="container-12 flex items-center justify-between py-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-primary text-white grid place-items-center">
                <Rocket size={18} />
              </div>
              <div>
                <div className="text-lg font-bold">InfluencerHub</div>
                <div className="text-xs text-textSecondary -mt-1">Find, Vet, and Manage Micro-Influencers Seamlessly.</div>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <NavLink to="/" className={({isActive}) => `text-sm ${isActive ? 'text-primary font-semibold' : 'text-textSecondary hover:text-primary'}`}>Dashboard</NavLink>
              <NavLink to="/marketplace" className={({isActive}) => `text-sm ${isActive ? 'text-primary font-semibold' : 'text-textSecondary hover:text-primary'}`}>Marketplace</NavLink>
              <NavLink to="/ai-match" className={({isActive}) => `text-sm ${isActive ? 'text-primary font-semibold' : 'text-textSecondary hover:text-primary'}`}>AI Match</NavLink>
              <NavLink to="/campaigns" className={({isActive}) => `text-sm ${isActive ? 'text-primary font-semibold' : 'text-textSecondary hover:text-primary'}`}>Campaigns</NavLink>
              <NavLink to="/settings" className={({isActive}) => `text-sm ${isActive ? 'text-primary font-semibold' : 'text-textSecondary hover:text-primary'}`}>Settings</NavLink>
            </nav>
          </div>
        </header>
      )
    }