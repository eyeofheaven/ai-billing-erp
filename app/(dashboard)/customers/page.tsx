"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Search, 
  Plus, 
  Filter, 
  MoreHorizontal,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  DollarSign,
  FileText,
  TrendingUp,
  TrendingDown,
  Star,
  Clock
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface Contact {
  id: string
  name: string
  company: string
  email: string
  phone: string
  address: string
  type: "customer" | "vendor"
  status: "active" | "inactive"
  totalRevenue?: number
  totalSpend?: number
  invoiceCount: number
  lastActivity: Date
  rating?: number
  tags: string[]
}

const mockContacts: Contact[] = [
  {
    id: "c1",
    name: "Sarah Johnson",
    company: "TechCorp Solutions",
    email: "sarah@techcorp.com",
    phone: "+1 (555) 123-4567",
    address: "123 Tech Avenue, San Francisco, CA 94107",
    type: "customer",
    status: "active",
    totalRevenue: 125000,
    invoiceCount: 24,
    lastActivity: new Date(Date.now() - 2 * 86400000),
    rating: 5,
    tags: ["Enterprise", "Priority"]
  },
  {
    id: "c2",
    name: "Michael Chen",
    company: "Global Imports Ltd",
    email: "mchen@globalimports.com",
    phone: "+1 (555) 234-5678",
    address: "456 Trade Center, Los Angeles, CA 90001",
    type: "vendor",
    status: "active",
    totalSpend: 89500,
    invoiceCount: 18,
    lastActivity: new Date(Date.now() - 5 * 86400000),
    rating: 4,
    tags: ["Preferred", "Electronics"]
  },
  {
    id: "c3",
    name: "Emily Watson",
    company: "Watson & Associates",
    email: "emily@watsonassoc.com",
    phone: "+1 (555) 345-6789",
    address: "789 Business Park, New York, NY 10001",
    type: "customer",
    status: "active",
    totalRevenue: 78200,
    invoiceCount: 12,
    lastActivity: new Date(Date.now() - 1 * 86400000),
    rating: 5,
    tags: ["SMB"]
  },
  {
    id: "c4",
    name: "Robert Martinez",
    company: "Supply Chain Pro",
    email: "rmartinez@scpro.com",
    phone: "+1 (555) 456-7890",
    address: "321 Logistics Way, Chicago, IL 60601",
    type: "vendor",
    status: "active",
    totalSpend: 156000,
    invoiceCount: 32,
    lastActivity: new Date(Date.now() - 3 * 86400000),
    rating: 5,
    tags: ["Strategic", "Raw Materials"]
  },
  {
    id: "c5",
    name: "Lisa Thompson",
    company: "Thompson Industries",
    email: "lisa@thompsonind.com",
    phone: "+1 (555) 567-8901",
    address: "555 Industrial Blvd, Detroit, MI 48201",
    type: "customer",
    status: "inactive",
    totalRevenue: 34500,
    invoiceCount: 8,
    lastActivity: new Date(Date.now() - 45 * 86400000),
    rating: 3,
    tags: ["Manufacturing"]
  },
  {
    id: "c6",
    name: "David Park",
    company: "Pacific Supplies Co",
    email: "dpark@pacificsupplies.com",
    phone: "+1 (555) 678-9012",
    address: "888 Harbor Drive, Seattle, WA 98101",
    type: "vendor",
    status: "active",
    totalSpend: 67800,
    invoiceCount: 15,
    lastActivity: new Date(Date.now() - 7 * 86400000),
    rating: 4,
    tags: ["Office Supplies"]
  },
]

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - date.getTime()) / 86400000)
  if (diffDays === 0) return "Today"
  if (diffDays === 1) return "Yesterday"
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  return `${Math.floor(diffDays / 30)} months ago`
}

function ContactCard({ contact }: { contact: Contact }) {
  return (
    <Card className="hover:border-primary/30 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={`https://avatar.vercel.sh/${contact.id}`} />
              <AvatarFallback>{contact.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{contact.name}</h3>
                {contact.rating && (
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: contact.rating }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                )}
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <Building2 className="h-3 w-3" />
                {contact.company}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge 
              variant="secondary" 
              className={cn(
                contact.status === "active" 
                  ? "bg-emerald-500/10 text-emerald-500" 
                  : "bg-slate-500/10 text-slate-400"
              )}
            >
              {contact.status}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>View Details</DropdownMenuItem>
                <DropdownMenuItem>Edit Contact</DropdownMenuItem>
                <DropdownMenuItem>Create Invoice</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-3.5 w-3.5" />
            <span className="truncate">{contact.email}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-3.5 w-3.5" />
            <span>{contact.phone}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between pt-4 border-t">
          <div>
            <p className="text-xs text-muted-foreground">
              {contact.type === "customer" ? "Total Revenue" : "Total Spend"}
            </p>
            <p className="text-lg font-semibold">
              {formatCurrency(contact.totalRevenue || contact.totalSpend || 0)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Invoices</p>
            <p className="text-lg font-semibold">{contact.invoiceCount}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Last Activity</p>
            <p className="text-sm">{formatRelativeTime(contact.lastActivity)}</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1">
          {contact.tags.map((tag, i) => (
            <Badge key={i} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("customers")

  const customers = mockContacts.filter(c => c.type === "customer")
  const vendors = mockContacts.filter(c => c.type === "vendor")

  const filteredContacts = (activeTab === "customers" ? customers : vendors).filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const customerStats = {
    total: customers.length,
    active: customers.filter(c => c.status === "active").length,
    totalRevenue: customers.reduce((sum, c) => sum + (c.totalRevenue || 0), 0),
  }

  const vendorStats = {
    total: vendors.length,
    active: vendors.filter(c => c.status === "active").length,
    totalSpend: vendors.reduce((sum, c) => sum + (c.totalSpend || 0), 0),
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Customers & Vendors</h1>
          <p className="text-muted-foreground">Manage your business relationships</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Contact
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="customers" className="gap-2">
              <User className="h-4 w-4" />
              Customers
              <Badge variant="secondary" className="ml-1">{customers.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="vendors" className="gap-2">
              <Building2 className="h-4 w-4" />
              Vendors
              <Badge variant="secondary" className="ml-1">{vendors.length}</Badge>
            </TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search contacts..."
                className="pl-9 w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="customers" className="space-y-6 mt-6">
          {/* Customer Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Customers</p>
                    <p className="text-2xl font-semibold">{customerStats.total}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-500/10">
                    <User className="h-5 w-5 text-blue-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active</p>
                    <p className="text-2xl font-semibold text-emerald-500">{customerStats.active}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-500/10">
                    <TrendingUp className="h-5 w-5 text-emerald-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-semibold">{formatCurrency(customerStats.totalRevenue)}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-violet-500/10">
                    <DollarSign className="h-5 w-5 text-violet-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Invoice Value</p>
                    <p className="text-2xl font-semibold">
                      {formatCurrency(customerStats.totalRevenue / customers.reduce((sum, c) => sum + c.invoiceCount, 0) || 0)}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-amber-500/10">
                    <FileText className="h-5 w-5 text-amber-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Customer List */}
          <div className="grid grid-cols-2 gap-4">
            {filteredContacts.map((contact) => (
              <ContactCard key={contact.id} contact={contact} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="vendors" className="space-y-6 mt-6">
          {/* Vendor Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Vendors</p>
                    <p className="text-2xl font-semibold">{vendorStats.total}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-500/10">
                    <Building2 className="h-5 w-5 text-blue-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active</p>
                    <p className="text-2xl font-semibold text-emerald-500">{vendorStats.active}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-500/10">
                    <TrendingUp className="h-5 w-5 text-emerald-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Spend</p>
                    <p className="text-2xl font-semibold">{formatCurrency(vendorStats.totalSpend)}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-rose-500/10">
                    <TrendingDown className="h-5 w-5 text-rose-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Order Value</p>
                    <p className="text-2xl font-semibold">
                      {formatCurrency(vendorStats.totalSpend / vendors.reduce((sum, c) => sum + c.invoiceCount, 0) || 0)}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-amber-500/10">
                    <FileText className="h-5 w-5 text-amber-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Vendor List */}
          <div className="grid grid-cols-2 gap-4">
            {filteredContacts.map((contact) => (
              <ContactCard key={contact.id} contact={contact} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
