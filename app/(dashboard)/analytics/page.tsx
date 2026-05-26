'use client'

import { useState } from 'react'
import {
  Search,
  Send,
  Sparkles,
  Code,
  Table as TableIcon,
  BarChart3,
  Database,
  History,
  Copy,
  Play,
  Lightbulb,
} from 'lucide-react'
import { ChartCard, MetricCard } from '@/components/metric-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { revenueChartData, productPerformanceData } from '@/lib/mock-data'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'

const CHART_COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
]

const sampleQueries = [
  'Show products below 20 units',
  'Highest selling items last month',
  'Vendors with delayed delivery',
  'Revenue by category',
  'Outstanding payments over 30 days',
]

const mockQueryResult = {
  query: 'Show products below 20 units',
  sql: `SELECT name, sku, quantity, min_stock, warehouse
FROM products
WHERE quantity < 20
ORDER BY quantity ASC;`,
  reasoning: 'I interpreted "below 20 units" as products with current stock quantity less than 20. This query finds all products meeting this criteria, ordered by the most critical (lowest stock) first.',
  results: [
    { name: 'LED Panel Light 40W', sku: 'SKU-006', quantity: 5, min_stock: 15, warehouse: 'Warehouse B' },
    { name: 'Hydraulic Pump HP500', sku: 'SKU-002', quantity: 8, min_stock: 10, warehouse: 'Warehouse A' },
    { name: 'Industrial Bearing A1', sku: 'SKU-001', quantity: 15, min_stock: 20, warehouse: 'Warehouse A' },
  ],
  suggestedViz: 'bar',
}

// Category data for pie chart
const categoryData = [
  { name: 'Machinery Parts', value: 35 },
  { name: 'Office Supplies', value: 20 },
  { name: 'Raw Materials', value: 25 },
  { name: 'Electrical', value: 12 },
  { name: 'Other', value: 8 },
]

export default function AnalyticsPage() {
  const [nlQuery, setNlQuery] = useState('')
  const [queryResult, setQueryResult] = useState<typeof mockQueryResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [queryHistory, setQueryHistory] = useState<string[]>([
    'Revenue by month',
    'Low stock items',
    'Top vendors by invoice amount',
  ])

  const handleQuery = () => {
    if (!nlQuery.trim()) return
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setQueryResult(mockQueryResult)
      setQueryHistory((prev) => [nlQuery, ...prev.slice(0, 4)])
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-sm text-muted-foreground">
            Natural language powered business intelligence
          </p>
        </div>
      </div>

      {/* NL Query Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            Ask AI
          </CardTitle>
          <CardDescription>
            Query your business data using natural language
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Ask anything about your data... e.g., 'Show me top selling products'"
                value={nlQuery}
                onChange={(e) => setNlQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
                className="pl-9"
              />
            </div>
            <Button onClick={handleQuery} disabled={isLoading}>
              {isLoading ? (
                <Sparkles className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              {isLoading ? 'Analyzing...' : 'Query'}
            </Button>
          </div>

          {/* Sample Queries */}
          <div className="flex flex-wrap gap-2">
            {sampleQueries.map((query, i) => (
              <Button
                key={i}
                variant="outline"
                size="sm"
                onClick={() => {
                  setNlQuery(query)
                  setIsLoading(true)
                  setTimeout(() => {
                    setQueryResult(mockQueryResult)
                    setQueryHistory((prev) => [query, ...prev.slice(0, 4)])
                    setIsLoading(false)
                  }, 1500)
                }}
                className="text-xs"
              >
                <Lightbulb className="mr-1 h-3 w-3" />
                {query}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Query Results */}
      {queryResult && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Results Tabs */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Query Results</CardTitle>
                  <Badge variant="secondary" className="font-mono">
                    {queryResult.results.length} rows
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="table">
                  <TabsList className="mb-4">
                    <TabsTrigger value="table">
                      <TableIcon className="mr-2 h-4 w-4" />
                      Table
                    </TabsTrigger>
                    <TabsTrigger value="chart">
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Chart
                    </TabsTrigger>
                    <TabsTrigger value="sql">
                      <Code className="mr-2 h-4 w-4" />
                      SQL
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="table" className="mt-0">
                    <div className="rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Product</TableHead>
                            <TableHead>SKU</TableHead>
                            <TableHead className="text-center">Quantity</TableHead>
                            <TableHead className="text-center">Min Stock</TableHead>
                            <TableHead>Warehouse</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {queryResult.results.map((row, i) => (
                            <TableRow key={i}>
                              <TableCell className="font-medium">{row.name}</TableCell>
                              <TableCell className="font-mono text-xs text-muted-foreground">
                                {row.sku}
                              </TableCell>
                              <TableCell className="text-center">
                                <span className={row.quantity < row.min_stock ? 'text-destructive font-medium' : ''}>
                                  {row.quantity}
                                </span>
                              </TableCell>
                              <TableCell className="text-center text-muted-foreground">
                                {row.min_stock}
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline">{row.warehouse}</Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>
                  <TabsContent value="chart" className="mt-0">
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={queryResult.results}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                        <XAxis
                          dataKey="name"
                          className="text-xs fill-muted-foreground"
                          tickLine={false}
                          axisLine={false}
                          tick={{ fontSize: 10 }}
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
                        />
                        <Bar dataKey="quantity" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="min_stock" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </TabsContent>
                  <TabsContent value="sql" className="mt-0">
                    <div className="relative">
                      <pre className="p-4 rounded-lg bg-muted/50 text-sm font-mono overflow-x-auto">
                        {queryResult.sql}
                      </pre>
                      <div className="absolute top-2 right-2 flex gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <Copy className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <Play className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* AI Reasoning */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  AI Reasoning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{queryResult.reasoning}</p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Query History */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <History className="h-4 w-4" />
                  Recent Queries
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {queryHistory.map((query, i) => (
                    <button
                      key={i}
                      onClick={() => setNlQuery(query)}
                      className="w-full text-left p-2 rounded-md text-sm hover:bg-accent transition-colors"
                    >
                      {query}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  Data Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Products</span>
                  <span className="font-medium">8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Invoices</span>
                  <span className="font-medium">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vendors</span>
                  <span className="font-medium">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Categories</span>
                  <span className="font-medium">5</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Default Analytics Charts */}
      {!queryResult && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard title="Total Revenue" value={1247500} prefix="₹" change={12.5} trend="up" />
            <MetricCard title="Total Orders" value={156} change={8.3} trend="up" />
            <MetricCard title="Avg Order Value" value={7997} prefix="₹" change={3.2} trend="up" />
            <MetricCard title="Active Vendors" value={5} change={0} trend="neutral" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ChartCard title="Revenue Trend" description="Monthly revenue over time">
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
                    formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-1))', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Category Distribution" description="Revenue by product category">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`${value}%`, '']}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </>
      )}
    </div>
  )
}
