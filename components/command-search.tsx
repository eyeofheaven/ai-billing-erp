'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCommandPaletteStore } from '@/lib/store'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import {
  LayoutDashboard,
  Receipt,
  FileText,
  ScanLine,
  Package,
  ShoppingCart,
  TrendingUp,
  BarChart3,
  History,
  Settings,
  Plus,
  Search,
  Sun,
  Moon,
  Calculator,
} from 'lucide-react'
import { useTheme } from 'next-themes'

const navigationItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard, keywords: ['home', 'overview'] },
  { name: 'Billing', href: '/billing', icon: Receipt, keywords: ['payments', 'charges'] },
  { name: 'Invoices', href: '/invoices', icon: FileText, keywords: ['bills', 'receipts'] },
  { name: 'OCR Processing', href: '/ocr', icon: ScanLine, keywords: ['scan', 'documents', 'upload'] },
  { name: 'Inventory', href: '/inventory', icon: Package, keywords: ['stock', 'products', 'items'] },
  { name: 'Purchase Orders', href: '/purchase-orders', icon: ShoppingCart, keywords: ['po', 'orders'] },
  { name: 'Forecasting', href: '/forecasting', icon: TrendingUp, keywords: ['predictions', 'ai', 'demand'] },
  { name: 'Analytics', href: '/analytics', icon: BarChart3, keywords: ['reports', 'insights', 'data'] },
  { name: 'Audit Logs', href: '/audit', icon: History, keywords: ['activity', 'logs', 'changes'] },
  { name: 'Settings', href: '/settings', icon: Settings, keywords: ['config', 'preferences'] },
]

const quickActions = [
  { name: 'Create Invoice', href: '/invoices/new', icon: Plus, keywords: ['new invoice', 'add'] },
  { name: 'Upload Document', href: '/ocr', icon: ScanLine, keywords: ['scan', 'ocr'] },
  { name: 'GST Calculator', href: '/billing?calculator=true', icon: Calculator, keywords: ['gst', 'tax'] },
]

export function CommandSearch() {
  const router = useRouter()
  const { isOpen, close } = useCommandPaletteStore()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        useCommandPaletteStore.getState().toggle()
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const runCommand = (command: () => void) => {
    close()
    command()
  }

  if (!mounted) return null

  return (
    <CommandDialog open={isOpen} onOpenChange={close}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        
        <CommandGroup heading="Quick Actions">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <CommandItem
                key={action.href}
                onSelect={() => runCommand(() => router.push(action.href))}
                className="gap-2"
              >
                <Icon className="h-4 w-4" />
                {action.name}
              </CommandItem>
            )
          })}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <CommandItem
                key={item.href}
                onSelect={() => runCommand(() => router.push(item.href))}
                className="gap-2"
              >
                <Icon className="h-4 w-4" />
                {item.name}
              </CommandItem>
            )
          })}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Theme">
          <CommandItem
            onSelect={() => runCommand(() => setTheme('light'))}
            className="gap-2"
          >
            <Sun className="h-4 w-4" />
            Light Mode
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => setTheme('dark'))}
            className="gap-2"
          >
            <Moon className="h-4 w-4" />
            Dark Mode
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
