"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Search,
  Filter,
  Download,
  Calendar,
  User,
  FileText,
  Settings,
  CreditCard,
  Package,
  Shield,
  Clock,
  ChevronRight,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import { cn } from "@/lib/utils"

interface AuditLog {
  id: string
  action: string
  category: "invoice" | "payment" | "inventory" | "user" | "settings" | "security"
  user: {
    name: string
    email: string
    avatar?: string
  }
  details: string
  ipAddress: string
  timestamp: Date
  status: "success" | "warning" | "error"
  metadata?: Record<string, string>
}

const mockAuditLogs: AuditLog[] = [
  {
    id: "log_001",
    action: "Invoice Created",
    category: "invoice",
    user: { name: "John Doe", email: "john@acme.com" },
    details: "Created invoice INV-2024-0892 for $12,450.00",
    ipAddress: "192.168.1.105",
    timestamp: new Date(Date.now() - 5 * 60000),
    status: "success",
    metadata: { invoiceId: "INV-2024-0892", amount: "$12,450.00" }
  },
  {
    id: "log_002",
    action: "Payment Received",
    category: "payment",
    user: { name: "System", email: "system@acme.com" },
    details: "Stripe webhook: Payment of $8,750.00 received for INV-2024-0891",
    ipAddress: "54.187.32.90",
    timestamp: new Date(Date.now() - 15 * 60000),
    status: "success",
    metadata: { paymentId: "pi_3abc123", gateway: "Stripe" }
  },
  {
    id: "log_003",
    action: "Stock Updated",
    category: "inventory",
    user: { name: "Jane Smith", email: "jane@acme.com" },
    details: "Updated stock for SKU-1234: 150 → 280 units",
    ipAddress: "192.168.1.110",
    timestamp: new Date(Date.now() - 45 * 60000),
    status: "success",
    metadata: { sku: "SKU-1234", change: "+130" }
  },
  {
    id: "log_004",
    action: "Failed Login Attempt",
    category: "security",
    user: { name: "Unknown", email: "unknown@example.com" },
    details: "Failed login attempt from suspicious IP address",
    ipAddress: "103.45.67.89",
    timestamp: new Date(Date.now() - 60 * 60000),
    status: "error",
    metadata: { reason: "Invalid credentials", attempts: "3" }
  },
  {
    id: "log_005",
    action: "User Invited",
    category: "user",
    user: { name: "John Doe", email: "john@acme.com" },
    details: "Invited mike@acme.com as Billing Specialist",
    ipAddress: "192.168.1.105",
    timestamp: new Date(Date.now() - 2 * 3600000),
    status: "success",
    metadata: { invitedEmail: "mike@acme.com", role: "Billing Specialist" }
  },
  {
    id: "log_006",
    action: "API Key Generated",
    category: "settings",
    user: { name: "John Doe", email: "john@acme.com" },
    details: "Generated new production API key",
    ipAddress: "192.168.1.105",
    timestamp: new Date(Date.now() - 3 * 3600000),
    status: "warning",
    metadata: { keyType: "Production", expiresIn: "Never" }
  },
  {
    id: "log_007",
    action: "Invoice Voided",
    category: "invoice",
    user: { name: "Jane Smith", email: "jane@acme.com" },
    details: "Voided invoice INV-2024-0850 - Customer requested cancellation",
    ipAddress: "192.168.1.110",
    timestamp: new Date(Date.now() - 4 * 3600000),
    status: "warning",
    metadata: { invoiceId: "INV-2024-0850", reason: "Customer cancellation" }
  },
  {
    id: "log_008",
    action: "Bulk Import",
    category: "inventory",
    user: { name: "Jane Smith", email: "jane@acme.com" },
    details: "Imported 245 products from CSV file",
    ipAddress: "192.168.1.110",
    timestamp: new Date(Date.now() - 5 * 3600000),
    status: "success",
    metadata: { itemsImported: "245", errors: "0" }
  },
  {
    id: "log_009",
    action: "Two-Factor Enabled",
    category: "security",
    user: { name: "Mike Wilson", email: "mike@acme.com" },
    details: "Enabled two-factor authentication via authenticator app",
    ipAddress: "192.168.1.115",
    timestamp: new Date(Date.now() - 24 * 3600000),
    status: "success",
    metadata: { method: "Authenticator App" }
  },
  {
    id: "log_010",
    action: "Payment Failed",
    category: "payment",
    user: { name: "System", email: "system@acme.com" },
    details: "Payment attempt failed for INV-2024-0845 - Card declined",
    ipAddress: "54.187.32.90",
    timestamp: new Date(Date.now() - 26 * 3600000),
    status: "error",
    metadata: { invoiceId: "INV-2024-0845", reason: "Insufficient funds" }
  },
]

const categoryIcons: Record<AuditLog["category"], React.ElementType> = {
  invoice: FileText,
  payment: CreditCard,
  inventory: Package,
  user: User,
  settings: Settings,
  security: Shield,
}

const categoryColors: Record<AuditLog["category"], string> = {
  invoice: "bg-blue-500/10 text-blue-500",
  payment: "bg-emerald-500/10 text-emerald-500",
  inventory: "bg-amber-500/10 text-amber-500",
  user: "bg-violet-500/10 text-violet-500",
  settings: "bg-slate-500/10 text-slate-400",
  security: "bg-rose-500/10 text-rose-500",
}

function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString()
}

export default function AuditPage() {
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredLogs = mockAuditLogs.filter(log => {
    const matchesSearch = 
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || log.category === categoryFilter
    const matchesStatus = statusFilter === "all" || log.status === statusFilter
    return matchesSearch && matchesCategory && matchesStatus
  })

  const stats = {
    total: mockAuditLogs.length,
    success: mockAuditLogs.filter(l => l.status === "success").length,
    warnings: mockAuditLogs.filter(l => l.status === "warning").length,
    errors: mockAuditLogs.filter(l => l.status === "error").length,
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Audit Log</h1>
          <p className="text-muted-foreground">Track all system activities and changes</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export Logs
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Events</p>
                <p className="text-2xl font-semibold">{stats.total}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted">
                <Clock className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Successful</p>
                <p className="text-2xl font-semibold text-emerald-500">{stats.success}</p>
              </div>
              <div className="p-3 rounded-lg bg-emerald-500/10">
                <CheckCircle className="h-5 w-5 text-emerald-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Warnings</p>
                <p className="text-2xl font-semibold text-amber-500">{stats.warnings}</p>
              </div>
              <div className="p-3 rounded-lg bg-amber-500/10">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Errors</p>
                <p className="text-2xl font-semibold text-rose-500">{stats.errors}</p>
              </div>
              <div className="p-3 rounded-lg bg-rose-500/10">
                <XCircle className="h-5 w-5 text-rose-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-6">
        {/* Main Log List */}
        <Card className="flex-1">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search events, users, or details..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="invoice">Invoices</SelectItem>
                  <SelectItem value="payment">Payments</SelectItem>
                  <SelectItem value="inventory">Inventory</SelectItem>
                  <SelectItem value="user">Users</SelectItem>
                  <SelectItem value="settings">Settings</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Calendar className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {filteredLogs.map((log) => {
                const Icon = categoryIcons[log.category]
                return (
                  <button
                    key={log.id}
                    onClick={() => setSelectedLog(log)}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 text-left hover:bg-muted/50 transition-colors",
                      selectedLog?.id === log.id && "bg-muted/50"
                    )}
                  >
                    <div className={cn("p-2 rounded-lg", categoryColors[log.category])}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium truncate">{log.action}</p>
                        {log.status === "warning" && (
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        )}
                        {log.status === "error" && (
                          <XCircle className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{log.details}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm">{log.user.name}</p>
                      <p className="text-xs text-muted-foreground">{formatRelativeTime(log.timestamp)}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                  </button>
                )
              })}
              {filteredLogs.length === 0 && (
                <div className="p-12 text-center text-muted-foreground">
                  <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No audit logs match your filters</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Detail Panel */}
        <Card className="w-96 shrink-0">
          <CardHeader>
            <CardTitle className="text-base">Event Details</CardTitle>
            <CardDescription>
              {selectedLog ? "View detailed information" : "Select an event to view details"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedLog ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className={cn("p-3 rounded-lg", categoryColors[selectedLog.category])}>
                    {(() => {
                      const Icon = categoryIcons[selectedLog.category]
                      return <Icon className="h-5 w-5" />
                    })()}
                  </div>
                  <div>
                    <p className="font-semibold">{selectedLog.action}</p>
                    <Badge
                      variant="secondary"
                      className={cn(
                        selectedLog.status === "success" && "bg-emerald-500/10 text-emerald-500",
                        selectedLog.status === "warning" && "bg-amber-500/10 text-amber-500",
                        selectedLog.status === "error" && "bg-rose-500/10 text-rose-500"
                      )}
                    >
                      {selectedLog.status}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Description</p>
                    <p className="text-sm">{selectedLog.details}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">User</p>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                        <User className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{selectedLog.user.name}</p>
                        <p className="text-xs text-muted-foreground">{selectedLog.user.email}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Timestamp</p>
                      <p className="text-sm">{selectedLog.timestamp.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">IP Address</p>
                      <p className="text-sm font-mono">{selectedLog.ipAddress}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Category</p>
                    <Badge variant="outline" className="capitalize">{selectedLog.category}</Badge>
                  </div>

                  {selectedLog.metadata && (
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Metadata</p>
                      <div className="rounded-lg border bg-muted/30 p-3 space-y-2">
                        {Object.entries(selectedLog.metadata).map(([key, value]) => (
                          <div key={key} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">{key}</span>
                            <span className="font-mono">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Eye className="h-4 w-4" />
                    View Related
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Download className="h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Select an event from the list to view its details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Activity Timeline Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Activity Timeline</CardTitle>
          <CardDescription>Visual overview of system activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-1 h-24">
            {Array.from({ length: 48 }).map((_, i) => {
              const height = Math.random() * 100
              const isError = Math.random() > 0.9
              const isWarning = !isError && Math.random() > 0.85
              return (
                <div
                  key={i}
                  className={cn(
                    "flex-1 rounded-t transition-all hover:opacity-80",
                    isError ? "bg-rose-500" : isWarning ? "bg-amber-500" : "bg-emerald-500/70"
                  )}
                  style={{ height: `${Math.max(height, 10)}%` }}
                  title={`${Math.floor(height)} events`}
                />
              )
            })}
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>48 hours ago</span>
            <span>24 hours ago</span>
            <span>Now</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
