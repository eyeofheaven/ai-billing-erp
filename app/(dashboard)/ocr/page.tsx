'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import {
  Upload,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Eye,
  Trash2,
  RotateCcw,
  Sparkles,
  FileCheck,
  ArrowUpRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { mockOCRDocuments, type OCRDocument } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const statusConfig = {
  processing: { icon: Clock, color: 'text-warning', bg: 'bg-warning/10', label: 'Processing' },
  review: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10', label: 'Needs Review' },
  approved: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10', label: 'Approved' },
  rejected: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10', label: 'Rejected' },
}

function ConfidenceBadge({ confidence }: { confidence: number }) {
  const getColor = () => {
    if (confidence >= 90) return 'bg-success/10 text-success border-success/20'
    if (confidence >= 70) return 'bg-warning/10 text-warning border-warning/20'
    return 'bg-destructive/10 text-destructive border-destructive/20'
  }

  return (
    <Badge variant="outline" className={cn('font-mono', getColor())}>
      {confidence > 0 ? `${confidence.toFixed(1)}%` : 'N/A'}
    </Badge>
  )
}

function DocumentReviewDialog({ document }: { document: OCRDocument }) {
  const [extractedData, setExtractedData] = useState({
    invoiceNumber: 'INV-2024-AUTO-001',
    vendor: 'Extracted Vendor Name',
    amount: '45000',
    gstNumber: '27AABCT1234F1Z5',
    date: '2024-01-20',
  })

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Eye className="mr-2 h-4 w-4" />
          Review
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>Review Extracted Data</DialogTitle>
          <DialogDescription>
            Compare and correct the AI-extracted data from {document.fileName}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 lg:grid-cols-2 mt-4">
          {/* Original Document Preview */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Original Document</h3>
            <div className="aspect-[3/4] rounded-lg border border-dashed bg-muted/50 flex items-center justify-center">
              <div className="text-center">
                <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">{document.fileName}</p>
                <p className="text-xs text-muted-foreground">Document preview placeholder</p>
              </div>
            </div>
          </div>

          {/* Extracted Data Editor */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">Extracted Data</h3>
              <ConfidenceBadge confidence={document.confidence} />
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="invoiceNumber" className="flex items-center gap-2">
                  Invoice Number
                  {document.confidence < 85 && (
                    <Badge variant="outline" className="bg-warning/10 text-warning text-[10px]">
                      Low confidence
                    </Badge>
                  )}
                </Label>
                <Input
                  id="invoiceNumber"
                  value={extractedData.invoiceNumber}
                  onChange={(e) => setExtractedData({ ...extractedData, invoiceNumber: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vendor">Vendor Name</Label>
                <Input
                  id="vendor"
                  value={extractedData.vendor}
                  onChange={(e) => setExtractedData({ ...extractedData, vendor: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gstNumber">GST Number</Label>
                <Input
                  id="gstNumber"
                  value={extractedData.gstNumber}
                  onChange={(e) => setExtractedData({ ...extractedData, gstNumber: e.target.value })}
                  className="font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={extractedData.amount}
                    onChange={(e) => setExtractedData({ ...extractedData, amount: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Invoice Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={extractedData.date}
                    onChange={(e) => setExtractedData({ ...extractedData, date: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <Separator />
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <XCircle className="mr-2 h-4 w-4" />
                Reject
              </Button>
              <Button className="flex-1 bg-success hover:bg-success/90">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Approve & Create Invoice
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default function OCRProcessingPage() {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState('all')

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    // Simulate upload
    setUploadProgress(0)
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null) return null
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setUploadProgress(null), 1000)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }, [])

  const filteredDocuments = mockOCRDocuments.filter((doc) => {
    if (activeTab === 'all') return true
    return doc.status === activeTab
  })

  // Stats
  const stats = {
    total: mockOCRDocuments.length,
    processing: mockOCRDocuments.filter((d) => d.status === 'processing').length,
    review: mockOCRDocuments.filter((d) => d.status === 'review').length,
    approved: mockOCRDocuments.filter((d) => d.status === 'approved').length,
    avgConfidence: mockOCRDocuments.filter((d) => d.confidence > 0).reduce((sum, d) => sum + d.confidence, 0) /
      mockOCRDocuments.filter((d) => d.confidence > 0).length || 0,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">OCR Processing</h1>
          <p className="text-sm text-muted-foreground">
            AI-powered document scanning and data extraction
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total Documents</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.review}</p>
                <p className="text-xs text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.approved}</p>
                <p className="text-xs text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.avgConfidence.toFixed(1)}%</p>
                <p className="text-xs text-muted-foreground">Avg. Confidence</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upload Area */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Upload Documents
            </CardTitle>
            <CardDescription>
              Drag & drop invoices for AI processing
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                'relative rounded-lg border-2 border-dashed p-8 transition-colors',
                isDragging
                  ? 'border-primary bg-primary/5'
                  : 'border-muted-foreground/25 hover:border-primary/50'
              )}
            >
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                multiple
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={() => {
                  setUploadProgress(0)
                  const interval = setInterval(() => {
                    setUploadProgress((prev) => {
                      if (prev === null) return null
                      if (prev >= 100) {
                        clearInterval(interval)
                        setTimeout(() => setUploadProgress(null), 1000)
                        return 100
                      }
                      return prev + 10
                    })
                  }, 200)
                }}
              />
              <div className="flex flex-col items-center text-center">
                <div className={cn(
                  'rounded-full p-3 mb-3 transition-colors',
                  isDragging ? 'bg-primary/10' : 'bg-muted'
                )}>
                  <Upload className={cn('h-6 w-6', isDragging ? 'text-primary' : 'text-muted-foreground')} />
                </div>
                <p className="text-sm font-medium">
                  {isDragging ? 'Drop files here' : 'Drop files or click to upload'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PDF, PNG, JPG up to 10MB
                </p>
              </div>
            </div>

            {uploadProgress !== null && (
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Uploading...</span>
                  <span className="font-medium">{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2" />
              </div>
            )}

            <Separator className="my-4" />

            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Supported Formats
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="gap-1">
                  <FileText className="h-3 w-3" /> PDF
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <ImageIcon className="h-3 w-3" /> PNG
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <ImageIcon className="h-3 w-3" /> JPG
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Document Queue */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Document Queue</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/invoices" className="flex items-center gap-1">
                  View Invoices
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="processing">Processing</TabsTrigger>
                <TabsTrigger value="review">Review</TabsTrigger>
                <TabsTrigger value="approved">Approved</TabsTrigger>
                <TabsTrigger value="rejected">Rejected</TabsTrigger>
              </TabsList>
              <TabsContent value={activeTab} className="mt-0">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Document</TableHead>
                        <TableHead>Upload Date</TableHead>
                        <TableHead>Confidence</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredDocuments.length > 0 ? (
                        filteredDocuments.map((doc) => {
                          const StatusIcon = statusConfig[doc.status].icon
                          return (
                            <TableRow key={doc.id}>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <FileText className="h-4 w-4 text-muted-foreground" />
                                  <span className="font-medium">{doc.fileName}</span>
                                </div>
                              </TableCell>
                              <TableCell className="text-muted-foreground text-sm">
                                {doc.uploadDate}
                              </TableCell>
                              <TableCell>
                                <ConfidenceBadge confidence={doc.confidence} />
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={cn(statusConfig[doc.status].bg, statusConfig[doc.status].color)}
                                >
                                  <StatusIcon className="mr-1 h-3 w-3" />
                                  {statusConfig[doc.status].label}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                <div className="flex items-center justify-end gap-1">
                                  {doc.status === 'review' && (
                                    <DocumentReviewDialog document={doc} />
                                  )}
                                  {doc.status === 'processing' && (
                                    <Button variant="ghost" size="sm" disabled>
                                      <Clock className="mr-2 h-4 w-4 animate-spin" />
                                      Processing
                                    </Button>
                                  )}
                                  {doc.status === 'rejected' && (
                                    <Button variant="ghost" size="sm">
                                      <RotateCcw className="mr-2 h-4 w-4" />
                                      Retry
                                    </Button>
                                  )}
                                  {doc.status === 'approved' && (
                                    <Button variant="ghost" size="sm">
                                      <FileCheck className="mr-2 h-4 w-4" />
                                      View Invoice
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          )
                        })
                      ) : (
                        <TableRow>
                          <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                            No documents found.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
