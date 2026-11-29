import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import Button from '../../src/components/Button'
import '../../src/index.css'

/**
 * Test-only harness for the Button component.
 *
 * Each scenario below is an id or scenario the real site never renders but the
 * acceptance criteria require the component to survive. `data-testid` values
 * are the contract used by `tests/button.spec.js`.
 */

// Every caller-provided onClick increments a counter, so tests can prove the
// handler never runs while the control is disabled or loading.
window.__buttonClicks = 0
const noop = () => {
  window.__buttonClicks += 1
}

function Harness() {
  return (
    <div className="space-y-2 p-4">
      {/* 1. Native button, explicitly disabled via the `disabled` prop */}
      <Button id="btn-disabled" disabled onClick={noop}>
        Disabled button
      </Button>

      {/* 2. Native button, loading */}
      <Button id="btn-loading" loading onClick={noop}>
        Loading button
      </Button>

      {/* 3. Caller tries to re-enable a disabled button and override a11y props */}
      <Button
        id="btn-conflict"
        disabled
        loading
        aria-busy={false}
        aria-disabled={false}
        className="caller-extra"
        title="conflict title"
        data-keep="kept"
      >
        Conflicting props button
      </Button>

      {/* 4. Disabled React Router Link */}
      <Button id="link-disabled" to="/somewhere" disabled onClick={noop}>
        Disabled router link
      </Button>

      {/* 5. Loading React Router Link */}
      <Button id="link-loading" to="/somewhere" loading onClick={noop}>
        Loading router link
      </Button>

      {/* 6. Caller tries to override `to` on a disabled link */}
      <Button id="link-to-override" to="/safe" disabled>
        Link with to prop
      </Button>

      {/* 7. Disabled plain anchor */}
      <Button id="anchor-disabled" href="/elsewhere" disabled onClick={noop}>
        Disabled anchor
      </Button>

      {/* 8. Loading plain anchor */}
      <Button id="anchor-loading" href="/elsewhere" loading onClick={noop}>
        Loading anchor
      </Button>

      {/* 9. Enabled controls must keep working */}
      <Button id="btn-enabled" type="submit" onClick={noop}>
        Enabled submit button
      </Button>
      <Button id="link-enabled" to="/reached" onClick={noop}>
        Enabled router link
      </Button>
      <Button id="anchor-enabled" href="#anchor-target" onClick={noop}>
        Enabled anchor
      </Button>

      {/* 10. Normal native attributes must still forward */}
      <Button id="attrs" title="A tooltip" data-role="forwarded" aria-label="Labelled">
        Attribute button
      </Button>

      <div id="reached">reached</div>
      <div id="anchor-target">anchor target</div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter initialEntries={['/']}>
      <Harness />
    </MemoryRouter>
  </StrictMode>,
)
