'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Download,
  Printer,
  Mail,
  Pencil,
  CheckCircle2,
  XCircle,
  Clock,
  MoreHorizontal,
  QrCode,
  FileText,
  Building2,
  Calendar,
  IndianRupee,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { mockInvoices, mockVendors, type InvoiceStatus } from '@/lib/mock-data'

const statusColors: Record<InvoiceStatus, string> = {
  draft: 'bg-muted text-muted-foreground',
  pending: 'bg-warning/10 text-warning border-warning/20',
  approved: 'bg-primary/10 text-primary border-primary/20',
  paid: 'bg-success/10 text-success border-success/20',
  cancelled: 'bg-destructive/10 text-destructive border-destructive/20',
}

const statusIcons: Record<InvoiceStatus, React.ReactNode> = {
  draft: <FileText className="h-4 w-4" />,
  pending: <Clock className="h-4 w-4" />,
  approved: <CheckCircle2 className="h-4 w-4" />,
  paid: <CheckCircle2 className="h-4 w-4" />,
  cancelled: <XCircle className="h-4 w-4" />,
}

export default function InvoiceDetailPage() {
  const params = useParams()
  const router = useRouter()
  const invoiceId = params.id as string

  const invoice = mockInvoices.find((inv) => inv.id === invoiceId)
  const vendor = mockVendors.find((v) => v.gstNumber === invoice?.vendorGST)

  if (!invoice) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <FileText className="h-12 w-12 text-muted-foreground/50 mb-4" />
        <h2 className="text-lg font-semibold">Invoice not found</h2>
        <p className="text-sm text-muted-foreground mb-4">
          The invoice you&apos;re looking for doesn&apos;t exist.
        </p>
        <Button asChild>
          <Link href="/invoices">Back to Invoices</Link>
        </Button>
      </div>
    )
  }

  // Timeline events
  const timeline = [
    { date: invoice.date, event: 'Invoice Created', user: 'John Smith' },
    ...(invoice.status !== 'draft'
      ? [{ date: invoice.date, event: 'Submitted for Review', user: 'John Smith' }]
      : []),
    ...(invoice.status === 'approved' || invoice.status === 'paid'
      ? [{ date: invoice.date, event: 'Invoice Approved', user: 'Finance Team' }]
      : []),
    ...(invoice.status === 'paid'
      ? [{ date: invoice.dueDate, event: 'Payment Received', user: 'System' }]
      : []),
    ...(invoice.status === 'cancelled'
      ? [{ date: invoice.date, event: 'Invoice Cancelled', user: 'Admin' }]
      : []),
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/invoices">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">{invoice.invoiceNumber}</h1>
              <Badge variant="outline" className={statusColors[invoice.status]}>
                {statusIcons[invoice.status]}
                <span className="ml-1">{invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}</span>
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{invoice.vendor}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {invoice.status === 'pending' && (
            <>
              <Button variant="outline" size="sm" className="text-destructive">
                <XCircle className="mr-2 h-4 w-4" />
                Reject
              </Button>
              <Button size="sm" className="bg-success hover:bg-success/90 text-success-foreground">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Approve
              </Button>
            </>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Pencil className="mr-2 h-4 w-4" />
                Edit Invoice
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Printer className="mr-2 h-4 w-4" />
                Print Invoice
              </DropdownMenuItem>
              <DropdownMenuItem>
                <QrCode className="mr-2 h-4 w-4" />
                Generate UPI QR
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Mail className="mr-2 h-4 w-4" />
                Send via Email
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                Cancel Invoice
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Invoice Details Card */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base">Invoice Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Invoice Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{invoice.date}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Due Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{invoice.dueDate}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">GST Type</p>
                  <Badge variant="outline" className="font-mono">
                    {invoice.gstType}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Vendor GST</p>
                  <span className="font-mono text-sm">{invoice.vendorGST}</span>
                </div>
              </div>

              <Separator />

              {/* Line Items */}
              <div>
                <h3 className="text-sm font-medium mb-3">Line Items</h3>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-center">HSN</TableHead>
                        <TableHead className="text-center">Qty</TableHead>
                        <TableHead className="text-right">Rate</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {invoice.items.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.description}</TableCell>
                          <TableCell className="text-center font-mono text-xs text-muted-foreground">
                            {item.hsnCode}
                          </TableCell>
                          <TableCell className="text-center">{item.quantity}</TableCell>
                          <TableCell className="text-right">₹{item.rate.toLocaleString('en-IN')}</TableCell>
                          <TableCell className="text-right font-medium">
                            ₹{item.amount.toLocaleString('en-IN')}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    <TableFooter>
                      <TableRow>
                        <TableCell colSpan={4} className="text-right">Subtotal</TableCell>
                        <TableCell className="text-right">₹{invoice.amount.toLocaleString('en-IN')}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell colSpan={4} className="text-right">
                          GST ({invoice.gstType}) @ 18%
                        </TableCell>
                        <TableCell className="text-right">₹{invoice.gstAmount.toLocaleString('en-IN')}</TableCell>
                      </TableRow>
                      <TableRow className="bg-muted/50">
                        <TableCell colSpan={4} className="text-right font-semibold">Total</TableCell>
                        <TableCell className="text-right font-bold text-lg">
                          ₹{invoice.totalAmount.toLocaleString('en-IN')}
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </div>
              </div>

              {/* GST Breakdown */}
              <div>
                <h3 className="text-sm font-medium mb-3">GST Breakdown</h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  {invoice.gstType === 'IGST' ? (
                    <Card className="p-4 bg-muted/30">
                      <p className="text-xs text-muted-foreground uppercase">IGST (18%)</p>
                      <p className="text-lg font-bold">₹{invoice.gstAmount.toLocaleString('en-IN')}</p>
                    </Card>
                  ) : (
                    <>
                      <Card className="p-4 bg-muted/30">
                        <p className="text-xs text-muted-foreground uppercase">CGST (9%)</p>
                        <p className="text-lg font-bold">₹{(invoice.gstAmount / 2).toLocaleString('en-IN')}</p>
                      </Card>
                      <Card className="p-4 bg-muted/30">
                        <p className="text-xs text-muted-foreground uppercase">SGST (9%)</p>
                        <p className="text-lg font-bold">₹{(invoice.gstAmount / 2).toLocaleString('en-IN')}</p>
                      </Card>
                    </>
                  )}
                  <Card className="p-4 bg-primary/5 border-primary/20">
                    <p className="text-xs text-muted-foreground uppercase">Total Tax</p>
                    <p className="text-lg font-bold text-primary">₹{invoice.gstAmount.toLocaleString('en-IN')}</p>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Vendor Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                Vendor Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-medium">{invoice.vendor}</p>
                <p className="text-sm text-muted-foreground">GST: {invoice.vendorGST}</p>
              </div>
              {vendor && (
                <>
                  <Separator />
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email</span>
                      <span className="font-medium">{vendor.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone</span>
                      <span className="font-medium">{vendor.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Invoices</span>
                      <span className="font-medium">{vendor.totalInvoices}</span>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Payment Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <IndianRupee className="h-4 w-4" />
                Payment Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{invoice.amount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">GST (18%)</span>
                  <span>₹{invoice.gstAmount.toLocaleString('en-IN')}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-base">
                  <span>Total</span>
                  <span className="text-primary">₹{invoice.totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
              {invoice.status !== 'paid' && invoice.status !== 'cancelled' && (
                <Button className="w-full">
                  <QrCode className="mr-2 h-4 w-4" />
                  Generate UPI QR
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeline.map((event, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="relative flex flex-col items-center">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      {index < timeline.length - 1 && (
                        <div className="h-full w-px bg-border absolute top-2" />
                      )}
                    </div>
                    <div className="pb-4">
                      <p className="text-sm font-medium">{event.event}</p>
                      <p className="text-xs text-muted-foreground">
                        {event.date} by {event.user}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
