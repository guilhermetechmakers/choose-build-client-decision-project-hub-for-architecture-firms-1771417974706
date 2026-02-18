import { useState, useCallback } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { AppSidebar, getSidebarCollapsed, setSidebarCollapsed } from '@/components/layout/app-sidebar'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth-context'
import { cn } from '@/lib/utils'

export function DashboardLayout() {
  const [collapsed, setCollapsedState] = useState(getSidebarCollapsed)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user } = useAuth()

  const onToggle = useCallback(() => {
    const next = !collapsed
    setCollapsedState(next)
    setSidebarCollapsed(next)
  }, [collapsed])

  const onMobileClose = useCallback(() => setMobileOpen(false), [])

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar
        collapsed={collapsed}
        onToggle={onToggle}
        isMobileOpen={mobileOpen}
        onMobileClose={onMobileClose}
      />
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-card px-4 md:px-6">
          <Button
            variant="tertiary"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex-1" />
          <span className="text-sm text-muted-foreground">{user?.name ?? user?.email}</span>
        </header>
        <main className="flex-1 p-4 md:p-6">
          <div className={cn('mx-auto max-w-content-wide')}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
