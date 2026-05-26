'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  IndianRupee,
  Package,
  CreditCard,
  AlertTriangle,
  ScanLine,
  Brain,
  TrendingUp,
  ArrowUpRight,
  FileText,
  Clock,
  AlertCircle,
} from 'lucide-react'
import { MetricCard, ChartCard } from '@/components/metric-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
import {
  dashboardMetrics,
  revenueChartData,
  inventoryMovementData,
  forecastData,
  productPerformanceData,
  mockInvoices,
  mockProducts,
  type InvoiceStatus,
} from '@/lib/mock-data'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const statusColors: Record<InvoiceStatus, string> = {
  draft: 'bg-muted text-muted-foreground',
  pending: 'bg-warning/10 text-warning',
  approved: 'bg-primary/10 text-primary',
  paid: 'bg-success/10 text-success',
  cancelled: 'bg-destructive/10 text-destructive',
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('7d')

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const lowStockProducts = mockProducts.filter((p) => p.quantity < p.minStock)
  const recentInvoices = mockInvoices.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Welcome back! Here&apos;s an overview of your business.
          </p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="24h">Last 24 hours</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Revenue"
          value={dashboardMetrics.revenue.value}
          change={dashboardMetrics.revenue.change}
          trend={dashboardMetrics.revenue.trend}
          icon={IndianRupee}
          prefix="₹"
          loading={loading}
        />
        <MetricCard
          title="Inventory Value"
          value={dashboardMetrics.inventoryValue.value}
          change={dashboardMetrics.inventoryValue.change}
          trend={dashboardMetrics.inventoryValue.trend}
          icon={Package}
          prefix="₹"
          loading={loading}
        />
        <MetricCard
          title="Outstanding Payments"
          value={dashboardMetrics.outstandingPayments.value}
          change={dashboardMetrics.outstandingPayments.change}
          trend={dashboardMetrics.outstandingPayments.trend}
          icon={CreditCard}
          prefix="₹"
          loading={loading}
        />
        <MetricCard
          title="Low Stock Alerts"
          value={dashboardMetrics.lowStockAlerts.value}
          change={dashboardMetrics.lowStockAlerts.change}
          trend={dashboardMetrics.lowStockAlerts.trend}
          icon={AlertTriangle}
          loading={loading}
        />
      </div>

      {/* AI Metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          title="OCR Success Rate"
          value={dashboardMetrics.ocrSuccessRate.value}
          change={dashboardMetrics.ocrSuccessRate.change}
          trend={dashboardMetrics.ocrSuccessRate.trend}
          icon={ScanLine}
          suffix="%"
          loading={loading}
        />
        <MetricCard
          title="AI Confidence Score"
          value={dashboardMetrics.aiConfidenceScore.value}
          change={dashboardMetrics.aiConfidenceScore.change}
          trend={dashboardMetrics.aiConfidenceScore.trend}
          icon={Brain}
          suffix="%"
          loading={loading}
        />
        <MetricCard
          title="Monthly Sales"
          value={dashboardMetrics.monthlySales.value}
          change={dashboardMetrics.monthlySales.change}
          trend={dashboardMetrics.monthlySales.trend}
          icon={TrendingUp}
          prefix="₹"
          loading={loading}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Revenue Chart */}
        <ChartCard
          title="Revenue & Expenses"
          description="Monthly revenue vs expenses trend"
          loading={loading}
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/analytics" className="flex items-center gap-1">
                View Details
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </Button>
          }
        >
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueChartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="month"
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `₹${(value / 100000).toFixed(0)}L`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
                formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Inventory Movement */}
        <ChartCard
          title="Inventory Movement"
          description="Inbound vs outbound stock flow"
          loading={loading}
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/inventory" className="flex items-center gap-1">
                View Inventory
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </Button>
          }
        >
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={inventoryMovementData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="date"
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="inbound"
                name="Inbound"
                stackId="1"
                stroke="hsl(var(--chart-1))"
                fill="hsl(var(--chart-1))"
                fillOpacity={0.3}
              />
              <Area
                type="monotone"
                dataKey="outbound"
                name="Outbound"
                stackId="2"
                stroke="hsl(var(--chart-3))"
                fill="hsl(var(--chart-3))"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Second Charts Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Forecast Chart */}
        <ChartCard
          title="Sales Forecast"
          description="AI-powered demand prediction with confidence bands"
          loading={loading}
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/forecasting" className="flex items-center gap-1">
                View Forecast
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </Button>
          }
        >
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="month"
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `₹${(value / 100000).toFixed(0)}L`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
                formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
              />
              <Area
                type="monotone"
                dataKey="upper"
                stroke="transparent"
                fill="hsl(var(--chart-1))"
                fillOpacity={0.1}
              />
              <Area
                type="monotone"
                dataKey="lower"
                stroke="transparent"
                fill="hsl(var(--background))"
              />
              <Line
                type="monotone"
                dataKey="predicted"
                name="Predicted"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: 'hsl(var(--chart-1))', r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Product Performance */}
        <ChartCard
          title="Product Performance"
          description="Top selling products by revenue"
          loading={loading}
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/analytics" className="flex items-center gap-1">
                View All
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </Button>
          }
        >
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={productPerformanceData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
              <XAxis
                type="number"
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`}
              />
              <YAxis
                type="category"
                dataKey="name"
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
                width={120}
                tick={{ fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
                formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Sales']}
              />
              <Bar dataKey="sales" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Tables Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Recent Invoices */}
        <ChartCard
          title="Recent Invoices"
          description="Latest billing activity"
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/invoices" className="flex items-center gap-1">
                View All
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </Button>
          }
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">
                    <Link href={`/invoices/${invoice.id}`} className="flex items-center gap-2 hover:text-primary">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      {invoice.invoiceNumber}
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {invoice.vendor.length > 15 ? invoice.vendor.slice(0, 15) + '...' : invoice.vendor}
                  </TableCell>
                  <TableCell>₹{invoice.totalAmount.toLocaleString('en-IN')}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={statusColors[invoice.status]}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ChartCard>

        {/* Low Stock Items */}
        <ChartCard
          title="Low Stock Alerts"
          description="Items below minimum stock level"
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/inventory" className="flex items-center gap-1">
                View Inventory
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </Button>
          }
        >
          {lowStockProducts.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Current</TableHead>
                  <TableHead>Min Stock</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lowStockProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-destructive" />
                        {product.name.length > 20 ? product.name.slice(0, 20) + '...' : product.name}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground font-mono text-xs">
                      {product.sku}
                    </TableCell>
                    <TableCell>
                      <span className="text-destructive font-medium">{product.quantity}</span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{product.minStock}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Package className="h-10 w-10 text-muted-foreground/50 mb-2" />
              <p className="text-sm font-medium text-muted-foreground">All items well stocked</p>
              <p className="text-xs text-muted-foreground">No low stock alerts at this time</p>
            </div>
          )}
        </ChartCard>
      </div>

      {/* Pending Reviews */}
      <ChartCard
        title="Pending Reviews"
        description="Documents and invoices awaiting approval"
        action={
          <Button variant="ghost" size="sm" asChild>
            <Link href="/ocr" className="flex items-center gap-1">
              Review Queue
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </Button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockInvoices
            .filter((inv) => inv.status === 'pending')
            .slice(0, 3)
            .map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-accent/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                    <Clock className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{invoice.invoiceNumber}</p>
                    <p className="text-xs text-muted-foreground">{invoice.vendor}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{invoice.totalAmount.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-muted-foreground">{invoice.date}</p>
                </div>
              </div>
            ))}
        </div>
      </ChartCard>
    </div>
  )
}
