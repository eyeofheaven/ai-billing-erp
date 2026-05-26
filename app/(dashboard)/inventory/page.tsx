'use client'

import { useState } from 'react'
import Link from 'next/link'
import { type ColumnDef } from '@tanstack/react-table'
import {
  Package,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  LayoutGrid,
  List,
  Warehouse,
  Plus,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  Pencil,
  ArrowUpDown,
  RefreshCw,
  History,
  AlertCircle,
} from 'lucide-react'
import { DataTable } from '@/components/data-table'
import { MetricCard, ChartCard } from '@/components/metric-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { mockProducts, type Product } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// Stock movement data
const stockMovementData = [
  { date: '01', stock: 450 },
  { date: '05', stock: 480 },
  { date: '10', stock: 420 },
  { date: '15', stock: 390 },
  { date: '20', stock: 460 },
  { date: '25', stock: 520 },
  { date: '30', stock: 553 },
]

function StockLevelBadge({ current, min, max }: { current: number; min: number; max: number }) {
  const percentage = ((current - min) / (max - min)) * 100
  
  if (current < min) {
    return (
      <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
        <AlertTriangle className="h-3 w-3" />
        Low Stock
      </Badge>
    )
  }
  if (percentage > 80) {
    return (
      <Badge variant="outline" className="bg-success/10 text-success border-success/20 gap-1">
        <TrendingUp className="h-3 w-3" />
        Optimal
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20 gap-1">
      <TrendingDown className="h-3 w-3" />
      Moderate
    </Badge>
  )
}

function ProductCard({ product }: { product: Product }) {
  const stockPercentage = Math.min(((product.quantity - product.minStock) / (product.maxStock - product.minStock)) * 100, 100)
  const isLowStock = product.quantity < product.minStock

  return (
    <Card className={cn('transition-all hover:shadow-md', isLowStock && 'border-destructive/50')}>
      <CardContent className="pt-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm truncate">{product.name}</h3>
            <p className="text-xs text-muted-foreground font-mono">{product.sku}</p>
          </div>
          <StockLevelBadge current={product.quantity} min={product.minStock} max={product.maxStock} />
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Stock Level</span>
            <span className={cn('font-medium', isLowStock && 'text-destructive')}>
              {product.quantity} / {product.maxStock}
            </span>
          </div>
          <Progress 
            value={Math.max(stockPercentage, 0)} 
            className={cn('h-2', isLowStock && '[&>div]:bg-destructive')} 
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{product.category}</span>
            <span>{product.warehouse}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function InventoryPage() {
  const [viewMode, setViewMode] = useState<'table' | 'grid' | 'warehouse'>('table')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [warehouseFilter, setWarehouseFilter] = useState<string>('all')

  // Calculate stats
  const totalItems = mockProducts.reduce((sum, p) => sum + p.quantity, 0)
  const totalValue = mockProducts.reduce((sum, p) => sum + p.quantity * p.unitPrice, 0)
  const lowStockItems = mockProducts.filter((p) => p.quantity < p.minStock).length
  const categories = [...new Set(mockProducts.map((p) => p.category))]
  const warehouses = [...new Set(mockProducts.map((p) => p.warehouse))]

  const filteredProducts = mockProducts.filter((product) => {
    if (categoryFilter !== 'all' && product.category !== categoryFilter) return false
    if (warehouseFilter !== 'all' && product.warehouse !== warehouseFilter) return false
    return true
  })

  // Group by warehouse for warehouse view
  const warehouseGroups = warehouses.reduce((acc, warehouse) => {
    acc[warehouse] = filteredProducts.filter((p) => p.warehouse === warehouse)
    return acc
  }, {} as Record<string, Product[]>)

  const columns: ColumnDef<Product>[] = [
    {
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'sku',
      header: 'SKU',
      cell: ({ row }) => (
        <span className="font-mono text-xs text-muted-foreground">{row.getValue('sku')}</span>
      ),
    },
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="-ml-4"
        >
          Product
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="max-w-[200px]">
          <p className="font-medium truncate">{row.getValue('name')}</p>
          <p className="text-xs text-muted-foreground">{row.original.category}</p>
        </div>
      ),
    },
    {
      accessorKey: 'quantity',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="-ml-4"
        >
          Stock
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => {
        const product = row.original
        const isLowStock = product.quantity < product.minStock
        return (
          <div className="flex items-center gap-2">
            <span className={cn('font-medium', isLowStock && 'text-destructive')}>
              {product.quantity}
            </span>
            {isLowStock && <AlertCircle className="h-4 w-4 text-destructive" />}
          </div>
        )
      },
    },
    {
      accessorKey: 'minStock',
      header: 'Min/Max',
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {row.original.minStock} / {row.original.maxStock}
        </span>
      ),
    },
    {
      accessorKey: 'unitPrice',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="-ml-4"
        >
          Unit Price
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <span className="font-medium">₹{(row.getValue('unitPrice') as number).toLocaleString('en-IN')}</span>
      ),
    },
    {
      accessorKey: 'warehouse',
      header: 'Warehouse',
      cell: ({ row }) => (
        <Badge variant="outline" className="font-normal">
          {row.getValue('warehouse')}
        </Badge>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const product = row.original
        return <StockLevelBadge current={product.quantity} min={product.minStock} max={product.maxStock} />
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const product = row.original
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem>
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Pencil className="mr-2 h-4 w-4" />
                Edit Product
              </DropdownMenuItem>
              <DropdownMenuItem>
                <History className="mr-2 h-4 w-4" />
                Stock History
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <RefreshCw className="mr-2 h-4 w-4" />
                Reorder Stock
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Inventory Management</h1>
          <p className="text-sm text-muted-foreground">
            Track and manage your product inventory
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Items"
          value={totalItems}
          icon={Package}
          change={8.2}
          trend="up"
        />
        <MetricCard
          title="Inventory Value"
          value={totalValue}
          prefix="₹"
          icon={Package}
          change={12.5}
          trend="up"
        />
        <MetricCard
          title="Low Stock Alerts"
          value={lowStockItems}
          icon={AlertTriangle}
          change={-15}
          trend="down"
        />
        <MetricCard
          title="Categories"
          value={categories.length}
          icon={LayoutGrid}
        />
      </div>

      {/* Stock Movement Chart */}
      <ChartCard
        title="Stock Movement"
        description="Total inventory levels over the past month"
      >
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={stockMovementData}>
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
            />
            <Area
              type="monotone"
              dataKey="stock"
              stroke="hsl(var(--chart-1))"
              fill="hsl(var(--chart-1))"
              fillOpacity={0.2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Filters and View Toggle */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={warehouseFilter} onValueChange={setWarehouseFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Warehouse" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Warehouses</SelectItem>
              {warehouses.map((wh) => (
                <SelectItem key={wh} value={wh}>{wh}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {(categoryFilter !== 'all' || warehouseFilter !== 'all') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCategoryFilter('all')
                setWarehouseFilter('all')
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
        <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as typeof viewMode)}>
          <TabsList>
            <TabsTrigger value="table">
              <List className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="grid">
              <LayoutGrid className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="warehouse">
              <Warehouse className="h-4 w-4" />
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content Views */}
      {viewMode === 'table' && (
        <DataTable
          columns={columns}
          data={filteredProducts}
          searchKey="name"
          searchPlaceholder="Search products..."
        />
      )}

      {viewMode === 'grid' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {viewMode === 'warehouse' && (
        <div className="space-y-6">
          {Object.entries(warehouseGroups).map(([warehouse, products]) => (
            <Card key={warehouse}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Warehouse className="h-4 w-4" />
                    {warehouse}
                  </CardTitle>
                  <Badge variant="secondary">{products.length} items</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
