'use client'

import { useState } from 'react'
import {
  Brain,
  TrendingUp,
  Calendar,
  Sparkles,
  RefreshCw,
  Info,
  ChevronRight,
  Package,
  AlertTriangle,
  ArrowUpRight,
  Target,
} from 'lucide-react'
import { ChartCard } from '@/components/metric-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { forecastData, mockProducts } from '@/lib/mock-data'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from 'recharts'

// Extended forecast data with historical context
const extendedForecastData = [
  { month: 'Oct', actual: 920000, predicted: null, lower: null, upper: null, type: 'historical' },
  { month: 'Nov', actual: 1050000, predicted: null, lower: null, upper: null, type: 'historical' },
  { month: 'Dec', actual: 1150000, predicted: null, lower: null, upper: null, type: 'historical' },
  { month: 'Jan', actual: 1247500, predicted: null, lower: null, upper: null, type: 'historical' },
  { month: 'Feb', actual: null, predicted: 1350000, lower: 1200000, upper: 1500000, type: 'forecast' },
  { month: 'Mar', actual: null, predicted: 1420000, lower: 1250000, upper: 1590000, type: 'forecast' },
  { month: 'Apr', actual: null, predicted: 1380000, lower: 1210000, upper: 1550000, type: 'forecast' },
  { month: 'May', actual: null, predicted: 1550000, lower: 1370000, upper: 1730000, type: 'forecast' },
  { month: 'Jun', actual: null, predicted: 1620000, lower: 1430000, upper: 1810000, type: 'forecast' },
]

// Demand predictions by product
const productDemandPredictions = [
  { product: 'Industrial Bearing A1', current: 15, predicted: 35, confidence: 92, reorderNeeded: true },
  { product: 'Hydraulic Pump HP500', current: 8, predicted: 18, confidence: 88, reorderNeeded: true },
  { product: 'Steel Rod 12mm', current: 45, predicted: 60, confidence: 85, reorderNeeded: true },
  { product: 'Copper Wire 2.5mm', current: 120, predicted: 100, confidence: 90, reorderNeeded: false },
  { product: 'LED Panel Light 40W', current: 5, predicted: 25, confidence: 78, reorderNeeded: true },
]

// Festival-aware calendar
const upcomingEvents = [
  { name: 'Republic Day', date: 'Jan 26', impact: 'high', type: 'holiday' },
  { name: 'Holi', date: 'Mar 25', impact: 'medium', type: 'festival' },
  { name: 'Financial Year End', date: 'Mar 31', impact: 'high', type: 'business' },
  { name: 'New Financial Year', date: 'Apr 1', impact: 'high', type: 'business' },
]

export default function ForecastingPage() {
  const [timeRange, setTimeRange] = useState('6m')
  const [modelType, setModelType] = useState('lstm')

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">AI Forecasting</h1>
            <p className="text-sm text-muted-foreground">
              Machine learning powered demand prediction and sales forecasting
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3m">3 Months</SelectItem>
                <SelectItem value="6m">6 Months</SelectItem>
                <SelectItem value="12m">12 Months</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh Model
            </Button>
          </div>
        </div>

        {/* Model Info Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Model</p>
                  <p className="text-lg font-semibold">LSTM Neural Network</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                  <Target className="h-6 w-6 text-success" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Accuracy</p>
                  <p className="text-lg font-semibold">94.2%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                  <Sparkles className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Confidence</p>
                  <p className="text-lg font-semibold">91.8%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                  <Calendar className="h-6 w-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Last Updated</p>
                  <p className="text-lg font-semibold">2 hours ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Forecast Chart */}
        <ChartCard
          title="Sales Forecast with Confidence Bands"
          description="Historical data and AI-predicted values with 95% confidence intervals"
          action={
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Info className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p>The shaded area represents the 95% confidence interval. Predictions become less certain further into the future.</p>
              </TooltipContent>
            </Tooltip>
          }
        >
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={extendedForecastData}>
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
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
                formatter={(value: number, name: string) => {
                  if (value === null) return ['-', name]
                  return [`₹${value.toLocaleString('en-IN')}`, name]
                }}
              />
              <Legend />
              {/* Confidence Band */}
              <Area
                type="monotone"
                dataKey="upper"
                stroke="transparent"
                fill="hsl(var(--chart-1))"
                fillOpacity={0.15}
                name="Upper Bound"
              />
              <Area
                type="monotone"
                dataKey="lower"
                stroke="transparent"
                fill="hsl(var(--background))"
                name="Lower Bound"
              />
              {/* Historical Line */}
              <Line
                type="monotone"
                dataKey="actual"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--chart-2))', r: 4 }}
                name="Actual"
                connectNulls={false}
              />
              {/* Forecast Line */}
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: 'hsl(var(--chart-1))', r: 4 }}
                name="Predicted"
                connectNulls={false}
              />
              <ReferenceLine
                x="Jan"
                stroke="hsl(var(--border))"
                strokeDasharray="3 3"
                label={{ value: 'Today', fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Demand Predictions */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Package className="h-4 w-4" />
                Product Demand Predictions
              </CardTitle>
              <CardDescription>AI-predicted demand for the next 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {productDemandPredictions.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 rounded-lg border">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.product}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-muted-foreground">
                          Current: <span className="font-medium text-foreground">{item.current}</span>
                        </span>
                        <ChevronRight className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          Predicted: <span className="font-medium text-primary">{item.predicted}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono">
                        {item.confidence}%
                      </Badge>
                      {item.reorderNeeded && (
                        <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                          <AlertTriangle className="mr-1 h-3 w-3" />
                          Reorder
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Festival Calendar */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Festival-Aware Calendar
              </CardTitle>
              <CardDescription>Upcoming events affecting demand</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${
                      event.impact === 'high' ? 'bg-destructive' : 'bg-warning'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{event.name}</p>
                      <p className="text-xs text-muted-foreground">{event.date}</p>
                    </div>
                    <Badge variant="outline" className="text-xs capitalize">
                      {event.type}
                    </Badge>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs font-medium text-muted-foreground mb-1">AI Insight</p>
                <p className="text-sm">
                  Expect <span className="font-medium text-primary">+25%</span> demand increase around financial year end. Consider pre-stocking high-demand items.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Explanation Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              AI Model Explanation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Key Factors</p>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Historical sales patterns
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Seasonal trends
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Festival calendar
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Economic indicators
                  </li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Model Performance</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">MAE</span>
                    <span className="font-mono">₹12,450</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">MAPE</span>
                    <span className="font-mono">5.8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">R² Score</span>
                    <span className="font-mono">0.942</span>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Recommendations</p>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-center gap-2">
                    <ArrowUpRight className="h-3 w-3 text-success" />
                    Increase safety stock by 15%
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowUpRight className="h-3 w-3 text-success" />
                    Reorder bearings by Jan 25
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowUpRight className="h-3 w-3 text-success" />
                    Review LED panel supplier
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  )
}
