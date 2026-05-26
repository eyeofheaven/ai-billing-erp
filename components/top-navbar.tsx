'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useSidebarStore, useWorkspaceStore, useCommandPaletteStore } from '@/lib/store'
import { mockNotifications } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import {
  Search,
  Bell,
  ChevronDown,
  Moon,
  Sun,
  User,
  LogOut,
  Settings,
  ChevronsUpDown,
  Check,
  Command,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Badge } from '@/components/ui/badge'
import { useTheme } from 'next-themes'

const breadcrumbMap: Record<string, string> = {
  '/': 'Dashboard',
  '/billing': 'Billing',
  '/invoices': 'Invoices',
  '/invoices/new': 'New Invoice',
  '/ocr': 'OCR Processing',
  '/inventory': 'Inventory',
  '/purchase-orders': 'Purchase Orders',
  '/forecasting': 'Forecasting',
  '/analytics': 'Analytics',
  '/audit': 'Audit Logs',
  '/settings': 'Settings',
}

export function TopNavbar() {
  const pathname = usePathname()
  const { isCollapsed } = useSidebarStore()
  const { currentWorkspace, workspaces, setCurrentWorkspace } = useWorkspaceStore()
  const { open: openCommandPalette } = useCommandPaletteStore()
  const { theme, setTheme } = useTheme()

  const currentWorkspaceData = workspaces.find((w) => w.id === currentWorkspace)
  const unreadNotifications = mockNotifications.filter((n) => !n.read)

  // Build breadcrumbs
  const pathSegments = pathname.split('/').filter(Boolean)
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    ...pathSegments.map((segment, index) => {
      const href = '/' + pathSegments.slice(0, index + 1).join('/')
      return {
        label: breadcrumbMap[href] || segment.charAt(0).toUpperCase() + segment.slice(1),
        href,
      }
    }),
  ]

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 h-14 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-300',
        isCollapsed ? 'left-16' : 'left-60'
      )}
    >
      <div className="flex h-full items-center justify-between px-4">
        {/* Left section: Workspace + Breadcrumbs */}
        <div className="flex items-center gap-4">
          {/* Workspace Switcher */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2 font-medium">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-xs font-bold text-primary">
                  {currentWorkspaceData?.name.charAt(0)}
                </div>
                <span className="hidden sm:inline">{currentWorkspaceData?.name}</span>
                <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-1" align="start">
              <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                Workspaces
              </div>
              {workspaces.map((workspace) => (
                <button
                  key={workspace.id}
                  onClick={() => setCurrentWorkspace(workspace.id)}
                  className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-xs font-bold text-primary">
                    {workspace.name.charAt(0)}
                  </div>
                  <span className="flex-1 text-left">{workspace.name}</span>
                  {workspace.id === currentWorkspace && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </button>
              ))}
            </PopoverContent>
          </Popover>

          {/* Breadcrumbs */}
          <nav className="hidden items-center gap-1 text-sm md:flex">
            {breadcrumbs.map((crumb, index) => (
              <div key={crumb.href} className="flex items-center gap-1">
                {index > 0 && <span className="text-muted-foreground">/</span>}
                {index === breadcrumbs.length - 1 ? (
                  <span className="font-medium text-foreground">{crumb.label}</span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {crumb.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Right section: Search, Notifications, Theme, Profile */}
        <div className="flex items-center gap-2">
          {/* Global Search */}
          <Button
            variant="outline"
            size="sm"
            onClick={openCommandPalette}
            className="hidden gap-2 text-muted-foreground sm:flex"
          >
            <Search className="h-4 w-4" />
            <span className="text-sm">Search...</span>
            <kbd className="pointer-events-none ml-2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:flex">
              <Command className="h-3 w-3" />K
            </kbd>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={openCommandPalette}
            className="sm:hidden"
          >
            <Search className="h-4 w-4" />
          </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                {unreadNotifications.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
                    {unreadNotifications.length}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="flex items-center justify-between">
                <span>Notifications</span>
                <Badge variant="secondary" className="text-xs">
                  {unreadNotifications.length} new
                </Badge>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {mockNotifications.slice(0, 5).map((notification) => (
                <DropdownMenuItem key={notification.id} className="flex flex-col items-start gap-1 p-3">
                  <div className="flex w-full items-center gap-2">
                    <span className={cn(
                      'h-2 w-2 rounded-full',
                      notification.type === 'warning' && 'bg-warning',
                      notification.type === 'success' && 'bg-success',
                      notification.type === 'info' && 'bg-primary'
                    )} />
                    <span className="font-medium text-sm">{notification.title}</span>
                    {!notification.read && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {notification.message}
                  </p>
                  <span className="text-[10px] text-muted-foreground">{notification.time}</span>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="justify-center text-sm font-medium text-primary">
                View all notifications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  JS
                </div>
                <span className="hidden text-sm font-medium lg:inline">John Smith</span>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span className="font-medium">John Smith</span>
                  <span className="text-xs text-muted-foreground">john@acmecorp.com</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
