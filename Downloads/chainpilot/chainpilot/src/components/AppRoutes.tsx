import { useEffect, useState } from 'react'
import { WalletsPage } from './app/Wallets'
import { PaymentsPage } from './app/Payments'
import { PermissionsPage } from './app/Permissions'
import { Dashboard, DASHBOARD_SIZE } from './Dashboard'
import { ScaleToFit } from './ui/ScaleToFit'

export const APP_ROUTES = ['dashboard', 'wallets', 'payments', 'permissions'] as const
type Route = (typeof APP_ROUTES)[number]

export function useRoute(): Route | null {
  const read = () => {
    const m = window.location.hash.match(/^#\/(\w+)/)
    return m && (APP_ROUTES as readonly string[]).includes(m[1]) ? (m[1] as Route) : null
  }
  const [r, setR] = useState(read)
  useEffect(() => {
    const on = () => { setR(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return r
}

const SIZE: Record<Route, [number, number]> = { dashboard: [DASHBOARD_SIZE.width, DASHBOARD_SIZE.height], wallets: [1440, 1180], payments: [1440, 1400], permissions: [1440, 1844] }

export function AppShell({ route }: { route: Route }) {
  const [w, h] = SIZE[route]
  return (
    <div className="min-h-screen bg-[#191919]">
      <ScaleToFit width={w} height={h} maxWidth={1440}>
        {route === 'dashboard' && <Dashboard links />}
        {route === 'wallets' && <WalletsPage />}
        {route === 'payments' && <PaymentsPage />}
        {route === 'permissions' && <PermissionsPage />}
      </ScaleToFit>
    </div>
  )
}
