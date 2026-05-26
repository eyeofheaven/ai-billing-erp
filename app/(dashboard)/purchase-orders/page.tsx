import { ShoppingCart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export default function PurchaseOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Purchase Orders</h1>
        <p className="text-sm text-muted-foreground">No purchase orders found.</p>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <ShoppingCart className="mb-4 h-12 w-12 text-muted-foreground/50" />
          <h2 className="text-lg font-semibold">No purchase orders</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Purchase order records will appear here when available.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
