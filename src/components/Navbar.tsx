import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white border-b">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-lg font-bold text-slate-900">MiEquipo</Link>
            <div className="hidden sm:flex sm:ml-6 sm:space-x-4">
              <Link to="/" className="text-sm text-slate-600 hover:text-slate-900">Home</Link>
              <Link to="/about" className="text-sm text-slate-600 hover:text-slate-900">About</Link>
              <Link to="/ex" className="text-sm text-slate-600 hover:text-slate-900">Example</Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="mailto:hello@example.com" className="hidden sm:inline-block bg-slate-900 text-white px-3 py-1.5 rounded-md text-sm">Contact</a>
            <button className="sm:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100">☰</button>
          </div>
        </div>
      </div>
    </nav>
  )
}
