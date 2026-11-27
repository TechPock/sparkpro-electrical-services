import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail, Clock3, MapPin, ArrowRight } from 'lucide-react'
import Logo from './Logo'
import Button from './Button'
import { navigation, site } from '../data/site'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const menuButtonRef = useRef(null)
  const drawerRef = useRef(null)
  // True when the drawer is closing because a link inside it was activated.
  // In that case focus must go to the destination page, not back to the
  // trigger (which would also fight the browser's own focus handling).
  const handoff = useRef(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation.
  //
  // The drawer used to close while focus was still on the link the user had
  // just activated. Hiding an ancestor of the focused element triggers
  // "Blocked aria-hidden on an element because its descendant retained focus"
  // in Chrome, and screen-reader users were left with no cursor. Focus is now
  // handed to the destination heading *before* the drawer is hidden (see the
  // effect below), so the drawer is only ever hidden while focus is outside it.
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])


  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Mobile drawer focus management: trap Tab inside the open drawer, close on
  // Escape and hand focus back to the trigger so keyboard users never land
  // behind the overlay.
  useEffect(() => {
    if (!mobileOpen) return undefined

    const drawer = drawerRef.current
    const getFocusable = () =>
      Array.from(
        drawer?.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null)

    // Move focus into the drawer as soon as it opens
    const initial = getFocusable()
    initial[0]?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMobileOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || !drawer?.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !drawer?.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  // Single place that decides where focus goes when the drawer closes.
  //
  //  - closed by Escape / the close button  -> back to the trigger
  //  - closed because a link was activated  -> the new page's <h1>
  //
  // Doing this in one effect (rather than two competing ones) is what fixes
  // the "Blocked aria-hidden on an element because its descendant retained
  // focus" warning: the drawer is never hidden while focus is inside it.
  const wasOpen = useRef(false)
  useEffect(() => {
    if (mobileOpen) {
      wasOpen.current = true
      return
    }
    if (!wasOpen.current) return
    wasOpen.current = false

    if (handoff.current) {
      handoff.current = false
      const main = document.getElementById('main')
      const heading = main?.querySelector('h1')
      const target = heading || main
      if (!target) return
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: false })
      return
    }

    menuButtonRef.current?.focus()
  }, [mobileOpen, location.pathname])

  // Called when a link inside the drawer is activated. Focus is moved out of
  // the drawer synchronously, before React applies aria-hidden to it, because
  // Chrome blocks aria-hidden on an element whose descendant still has focus.
  const handleDrawerNavigate = () => {
    handoff.current = true
    const active = document.activeElement
    if (active && drawerRef.current?.contains(active)) active.blur()
  }

  return (
    <>
      {/* Skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Utility bar */}
      <div className="hidden bg-navy-900 text-white lg:block">
        <div className="container-page flex h-10 items-center justify-between text-[0.76rem]">
          <div className="flex items-center gap-6 text-white/65">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-spark-400" aria-hidden="true" />
              {site.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5 text-spark-400" aria-hidden="true" />
              Mon–Fri 8am–6pm · Sat 9am–4pm
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {site.email}
            </a>
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-1.5 font-bold text-spark-300 transition-colors hover:text-spark-400"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 isolate border-b bg-white transition-all duration-300 ${
          scrolled
            ? 'border-navy-100 shadow-[0_10px_30px_-24px_rgba(16,36,58,0.6)]'
            : 'border-transparent'
        }`}
      >
        <div className="container-page">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled ? 'h-[68px]' : 'h-[76px]'
            }`}
          >
            <Logo markClass={scrolled ? 'h-9 w-9' : 'h-10 w-10'} />

            {/* Desktop nav */}
            <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
              {navigation.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `group relative rounded-full px-4 py-2 text-[0.88rem] font-semibold transition-colors ${
                      isActive ? 'text-electric-600' : 'text-navy-700 hover:text-electric-600'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={`absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-electric-500 to-spark-400 transition-transform duration-300 ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <Button to="/contact" variant="primary" size="md" withArrow>
                Request a Quote
              </Button>
            </div>

            {/* Mobile trigger */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 bg-white text-navy-800 transition-colors hover:border-electric-500 hover:text-electric-600 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-[60] md:hidden ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          tabIndex={mobileOpen ? 0 : -1}
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 h-full w-full bg-navy-950/50 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          ref={drawerRef}
          className={`absolute right-0 top-0 flex h-[100dvh] w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
            <Logo markClass="h-9 w-9" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              tabIndex={mobileOpen ? 0 : -1}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy-200 text-navy-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1">
              {navigation.map((item, index) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={handleDrawerNavigate}
                    tabIndex={mobileOpen ? 0 : -1}
                    style={{ transitionDelay: mobileOpen ? `${index * 60 + 80}ms` : '0ms' }}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3.5 text-[1rem] font-semibold transition-all duration-300 ${
                        mobileOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                      } ${
                        isActive
                          ? 'bg-electric-50 text-electric-600'
                          : 'text-navy-800 hover:bg-navy-50'
                      }`
                    }
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 opacity-40" aria-hidden="true" />
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-navy-900 p-5 text-white">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-spark-300">
                Need a hand?
              </p>
              <a
                href={`tel:${site.phone.replace(/\s/g, '')}`}
                tabIndex={mobileOpen ? 0 : -1}
                className="mt-2 flex items-center gap-2 text-[1.05rem] font-bold"
              >
                <Phone className="h-4 w-4 text-spark-400" aria-hidden="true" />
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                tabIndex={mobileOpen ? 0 : -1}
                className="mt-1.5 block truncate text-[0.8rem] text-white/60"
              >
                {site.email}
              </a>
              <p className="mt-3 flex items-center gap-1.5 text-[0.76rem] text-white/50">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {site.location}
              </p>
            </div>
          </nav>

          <div className="border-t border-navy-100 p-5">
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              withArrow
              className="w-full"
              onClick={handleDrawerNavigate}
              tabIndex={mobileOpen ? 0 : -1}
            >
              Request a Quote
            </Button>
            <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-charcoal/40">
              Concept project prototype · illustrative details
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
