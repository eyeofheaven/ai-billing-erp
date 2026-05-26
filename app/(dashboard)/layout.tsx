'use client'

import { useSidebarStore } from '@/lib/store'
import { AppSidebar } from '@/components/app-sidebar'
import { TopNavbar } from '@/components/top-navbar'
import { CommandSearch } from '@/components/command-search'
import { cn } from '@/lib/utils'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isCollapsed } = useSidebarStore()

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <TopNavbar />
      <CommandSearch />
      <main
        className={cn(
          'min-h-screen pt-14 transition-all duration-300',
          isCollapsed ? 'pl-16' : 'pl-60'
        )}
      >
        <div className="p-6">{children}</div>
      </main>
    </div>
  )
}
