import { Link } from 'react-router-dom'

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-encre text-or-300">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M5 19v-7a7 7 0 0 1 14 0v7M3 19h18" />
        </svg>
      </span>
      <span className="font-serif text-xl font-semibold leading-none">
        Salles <span className="text-or-500">Mauritanie</span>
      </span>
    </Link>
  )
}
