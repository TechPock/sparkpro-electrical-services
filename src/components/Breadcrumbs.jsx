import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumbs({ items = [], tone = 'dark' }) {
  const isLightTone = tone === 'light'

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-[0.8rem] font-medium ${
          isLightTone ? 'text-white/60' : 'text-charcoal/60'
        }`}
      >
        <li>
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 transition-colors ${
              isLightTone ? 'hover:text-white' : 'hover:text-electric-600'
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
              {isLast || !item.to ? (
                <span aria-current={isLast ? 'page' : undefined} className={isLightTone ? 'text-white' : 'text-navy-800'}>
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`transition-colors ${isLightTone ? 'hover:text-white' : 'hover:text-electric-600'}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
