import React from 'react'
import Home from './Home'
import Find from './Find'
import Request from './Request'
import Admin from './Admin'

const routes = {
  home: <Home />,
  find: <Find />,
  request: <Request />,
  manage: <Admin />,
}

function useHashRoute() {
  const [route, setRoute] = React.useState(() => (location.hash?.slice(1) || 'home'))
  React.useEffect(() => {
    const onHash = () => setRoute(location.hash?.slice(1) || 'home')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return [route, (r)=>location.hash = r]
}

export default function App() {
  const [route, nav] = useHashRoute()
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="container row py-3">
          <div className="font-extrabold tracking-tight">DriveON Pro</div>
          <nav className="flex items-center gap-4">
            <a href="#home" className="text-slate-600">Home</a>
            <a href="#request" className="text-slate-600">Request Quote</a>
            <a href="#find" className="btn btn-primary">Find a Mechanic</a>
          </nav>
        </div>
      </header>

      <main>
        {routes[route] || <Home/>}
      </main>

      <footer className="border-t border-slate-200 bg-white text-slate-600">
        <div className="container row py-4">
          <small>&copy; {new Date().getFullYear()} DriveON Pro. All rights reserved.</small>
          <a href="#find" className="text-slate-600">Find a Mechanic</a>
        </div>
      </footer>
    </div>
  )
}
