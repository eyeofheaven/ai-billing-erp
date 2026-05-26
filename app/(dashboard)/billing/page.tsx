'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  FileText,
  Calculator,
  Plus,
} from 'lucide-react'
import { MetricCard, ChartCard } from '@/components/metric-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { mockInvoices, mockVendors, type InvoiceStatus } from '@/lib/mock-data'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts'

const statusColors: Record<InvoiceStatus, string> = {
  draft: 'bg-muted text-muted-foreground',
  pending: 'bg-warning/10 text-warning',
  approved: 'bg-primary/10 text-primary',
  paid: 'bg-success/10 text-success',
  cancelled: 'bg-destructive/10 text-destructive',
}

const CHART_COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
]

export default function BillingPage() {
  const [calculatorAmount, setCalculatorAmount] = useState('')
  const [calculatorGstType, setCalculatorGstType] = useState<'IGST' | 'CGST'>('IGST')
  const [calculatorGstRate, setCalculatorGstRate] = useState('18')

  // Calculate billing stats
  const totalBilled = mockInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0)
  const paidAmount = mockInvoices
    .filter((inv) => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.totalAmount, 0)
  const pendingAmount = mockInvoices
    .filter((inv) => inv.status === 'pending' || inv.status === 'approved')
    .reduce((sum, inv) => sum + inv.totalAmount, 0)
  const overdueAmount = mockInvoices
    .filter((inv) => inv.status === 'pending' && new Date(inv.dueDate) < new Date())
    .reduce((sum, inv) => sum + inv.totalAmount, 0)

  // Status distribution data
  const statusDistribution = [
    { name: 'Paid', value: mockInvoices.filter((inv) => inv.status === 'paid').length },
    { name: 'Approved', value: mockInvoices.filter((inv) => inv.status === 'approved').length },
    { name: 'Pending', value: mockInvoices.filter((inv) => inv.status === 'pending').length },
    { name: 'Draft', value: mockInvoices.filter((inv) => inv.status === 'draft').length },
    { name: 'Cancelled', value: mockInvoices.filter((inv) => inv.status === 'cancelled').length },
  ].filter((item) => item.value > 0)

  // GST breakdown
  const gstBreakdown = {
    igst: mockInvoices
      .filter((inv) => inv.gstType === 'IGST')
      .reduce((sum, inv) => sum + inv.gstAmount, 0),
    cgst: mockInvoices
      .filter((inv) => inv.gstType === 'CGST')
      .reduce((sum, inv) => sum + inv.gstAmount / 2, 0),
    sgst: mockInvoices
      .filter((inv) => inv.gstType === 'SGST' || inv.gstType === 'CGST')
      .reduce((sum, inv) => sum + inv.gstAmount / 2, 0),
  }

  // GST Calculator
  const amount = parseFloat(calculatorAmount) || 0
  const gstRate = parseFloat(calculatorGstRate) || 18
  const calculatedGst = amount * (gstRate / 100)
  const calculatedTotal = amount + calculatedGst

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Billing Overview</h1>
          <p className="text-sm text-muted-foreground">
            Track payments, invoices, and GST calculations
          </p>
        </div>
        <Button size="sm" asChild>
          <Link href="/invoices/new">
            <Plus className="mr-2 h-4 w-4" />
            Create Invoice
          </Link>
        </Button>
      </div>

      {/* Billing Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Billed"
          value={totalBilled}
          prefix="₹"
          icon={IndianRupee}
          change={15.3}
          trend="up"
        />
        <MetricCard
          title="Paid"
          value={paidAmount}
          prefix="₹"
          icon={CheckCircle2}
          change={22.1}
          trend="up"
        />
        <MetricCard
          title="Outstanding"
          value={pendingAmount}
          prefix="₹"
          icon={Clock}
          change={-8.5}
          trend="down"
        />
        <MetricCard
          title="Overdue"
          value={overdueAmount}
          prefix="₹"
          icon={AlertCircle}
          change={0}
          trend="neutral"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Invoice Status Distribution */}
          <ChartCard
            title="Invoice Status Distribution"
            description="Breakdown of invoices by current status"
            action={
              <Button variant="ghost" size="sm" asChild>
                <Link href="/invoices" className="flex items-center gap-1">
                  View All
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </Button>
            }
          >
            <div className="flex items-center justify-center">
              <ResponsiveContainer width={300} height={200}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          {/* GST Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">GST Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">IGST Collected</p>
                  <p className="text-2xl font-bold mt-1">₹{gstBreakdown.igst.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">CGST Collected</p>
                  <p className="text-2xl font-bold mt-1">₹{gstBreakdown.cgst.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">SGST Collected</p>
                  <p className="text-2xl font-bold mt-1">₹{gstBreakdown.sgst.toLocaleString('en-IN')}</p>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total GST Liability</span>
                <span className="text-lg font-bold text-primary">
                  ₹{(gstBreakdown.igst + gstBreakdown.cgst + gstBreakdown.sgst).toLocaleString('en-IN')}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Top Vendors */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Top Vendors by Outstanding</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/vendors" className="flex items-center gap-1">
                  View All
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor</TableHead>
                    <TableHead>GST Number</TableHead>
                    <TableHead className="text-center">Invoices</TableHead>
                    <TableHead className="text-right">Outstanding</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockVendors
                    .filter((v) => v.outstandingAmount > 0)
                    .sort((a, b) => b.outstandingAmount - a.outstandingAmount)
                    .slice(0, 5)
                    .map((vendor) => (
                      <TableRow key={vendor.id}>
                        <TableCell className="font-medium">{vendor.name}</TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {vendor.gstNumber}
                        </TableCell>
                        <TableCell className="text-center">{vendor.totalInvoices}</TableCell>
                        <TableCell className="text-right font-medium">
                          ₹{vendor.outstandingAmount.toLocaleString('en-IN')}
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* GST Calculator */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Calculator className="h-4 w-4" />
                GST Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (₹)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={calculatorAmount}
                  onChange={(e) => setCalculatorAmount(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <Label>GST Type</Label>
                  <Select
                    value={calculatorGstType}
                    onValueChange={(v) => setCalculatorGstType(v as 'IGST' | 'CGST')}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IGST">IGST</SelectItem>
                      <SelectItem value="CGST">CGST+SGST</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>GST Rate (%)</Label>
                  <Select value={calculatorGstRate} onValueChange={setCalculatorGstRate}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5%</SelectItem>
                      <SelectItem value="12">12%</SelectItem>
                      <SelectItem value="18">18%</SelectItem>
                      <SelectItem value="28">28%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Base Amount</span>
                  <span className="font-medium">₹{amount.toLocaleString('en-IN')}</span>
                </div>
                {calculatorGstType === 'IGST' ? (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">IGST ({gstRate}%)</span>
                    <span className="font-medium">₹{calculatedGst.toLocaleString('en-IN')}</span>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">CGST ({gstRate / 2}%)</span>
                      <span className="font-medium">₹{(calculatedGst / 2).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">SGST ({gstRate / 2}%)</span>
                      <span className="font-medium">₹{(calculatedGst / 2).toLocaleString('en-IN')}</span>
                    </div>
                  </>
                )}
                <Separator />
                <div className="flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span className="text-primary">₹{calculatedTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockInvoices.slice(0, 4).map((invoice) => (
                <div key={invoice.id} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/invoices/${invoice.id}`}
                      className="text-sm font-medium hover:text-primary transition-colors"
                    >
                      {invoice.invoiceNumber}
                    </Link>
                    <p className="text-xs text-muted-foreground truncate">{invoice.vendor}</p>
                  </div>
                  <Badge variant="outline" className={statusColors[invoice.status]}>
                    {invoice.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
