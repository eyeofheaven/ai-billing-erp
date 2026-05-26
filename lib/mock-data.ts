// Invoice statuses
export type InvoiceStatus = 'draft' | 'pending' | 'approved' | 'paid' | 'cancelled'
export type GSTType = 'CGST' | 'SGST' | 'IGST'

export interface Invoice {
  id: string
  invoiceNumber: string
  vendor: string
  vendorGST: string
  amount: number
  gstAmount: number
  gstType: GSTType
  totalAmount: number
  status: InvoiceStatus
  date: string
  dueDate: string
  items: InvoiceItem[]
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  rate: number
  amount: number
  hsnCode: string
  gstRate: number
}

export interface Product {
  id: string
  sku: string
  name: string
  category: string
  quantity: number
  minStock: number
  maxStock: number
  unitPrice: number
  supplier: string
  warehouse: string
  lastRestocked: string
  expiryDate?: string
  batchNumber?: string
}

export interface Vendor {
  id: string
  name: string
  gstNumber: string
  email: string
  phone: string
  address: string
  totalInvoices: number
  outstandingAmount: number
}

export interface OCRDocument {
  id: string
  fileName: string
  uploadDate: string
  status: 'processing' | 'review' | 'approved' | 'rejected'
  confidence: number
  extractedData?: Partial<Invoice>
  originalUrl: string
}

export interface AuditLog {
  id: string
  action: string
  user: string
  timestamp: string
  module: string
  details: string
  ipAddress: string
}

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: 'INV001',
    invoiceNumber: 'INV-2024-001',
    vendor: 'Tech Solutions Pvt Ltd',
    vendorGST: '27AABCT1234F1Z5',
    amount: 45000,
    gstAmount: 8100,
    gstType: 'IGST',
    totalAmount: 53100,
    status: 'approved',
    date: '2024-01-15',
    dueDate: '2024-02-15',
    items: [
      { id: '1', description: 'Server Maintenance', quantity: 1, rate: 25000, amount: 25000, hsnCode: '998314', gstRate: 18 },
      { id: '2', description: 'Cloud Services', quantity: 1, rate: 20000, amount: 20000, hsnCode: '998315', gstRate: 18 },
    ],
  },
  {
    id: 'INV002',
    invoiceNumber: 'INV-2024-002',
    vendor: 'Office Supplies Co',
    vendorGST: '27AABCO5678G2Z6',
    amount: 12500,
    gstAmount: 2250,
    gstType: 'CGST',
    totalAmount: 14750,
    status: 'pending',
    date: '2024-01-18',
    dueDate: '2024-02-18',
    items: [
      { id: '1', description: 'Printer Paper A4', quantity: 50, rate: 150, amount: 7500, hsnCode: '4802', gstRate: 18 },
      { id: '2', description: 'Ink Cartridges', quantity: 10, rate: 500, amount: 5000, hsnCode: '8443', gstRate: 18 },
    ],
  },
  {
    id: 'INV003',
    invoiceNumber: 'INV-2024-003',
    vendor: 'Logistics Partners',
    vendorGST: '27AABLP9012H3Z7',
    amount: 78000,
    gstAmount: 14040,
    gstType: 'SGST',
    totalAmount: 92040,
    status: 'paid',
    date: '2024-01-10',
    dueDate: '2024-02-10',
    items: [
      { id: '1', description: 'Freight Charges', quantity: 1, rate: 50000, amount: 50000, hsnCode: '996511', gstRate: 18 },
      { id: '2', description: 'Handling Charges', quantity: 1, rate: 28000, amount: 28000, hsnCode: '996512', gstRate: 18 },
    ],
  },
  {
    id: 'INV004',
    invoiceNumber: 'INV-2024-004',
    vendor: 'Raw Materials Inc',
    vendorGST: '27AABRM3456I4Z8',
    amount: 125000,
    gstAmount: 22500,
    gstType: 'IGST',
    totalAmount: 147500,
    status: 'draft',
    date: '2024-01-20',
    dueDate: '2024-02-20',
    items: [
      { id: '1', description: 'Steel Rods', quantity: 100, rate: 750, amount: 75000, hsnCode: '7214', gstRate: 18 },
      { id: '2', description: 'Copper Wire', quantity: 50, rate: 1000, amount: 50000, hsnCode: '7408', gstRate: 18 },
    ],
  },
  {
    id: 'INV005',
    invoiceNumber: 'INV-2024-005',
    vendor: 'Marketing Agency',
    vendorGST: '27AABMA7890J5Z9',
    amount: 35000,
    gstAmount: 6300,
    gstType: 'CGST',
    totalAmount: 41300,
    status: 'cancelled',
    date: '2024-01-12',
    dueDate: '2024-02-12',
    items: [
      { id: '1', description: 'Digital Campaign', quantity: 1, rate: 25000, amount: 25000, hsnCode: '998361', gstRate: 18 },
      { id: '2', description: 'SEO Services', quantity: 1, rate: 10000, amount: 10000, hsnCode: '998366', gstRate: 18 },
    ],
  },
]

// Mock Products
export const mockProducts: Product[] = [
  { id: 'PRD001', sku: 'SKU-001', name: 'Industrial Bearing A1', category: 'Machinery Parts', quantity: 15, minStock: 20, maxStock: 100, unitPrice: 2500, supplier: 'Tech Solutions Pvt Ltd', warehouse: 'Warehouse A', lastRestocked: '2024-01-10', batchNumber: 'BA-2024-001' },
  { id: 'PRD002', sku: 'SKU-002', name: 'Hydraulic Pump HP500', category: 'Machinery Parts', quantity: 8, minStock: 10, maxStock: 50, unitPrice: 15000, supplier: 'Hydraulics Corp', warehouse: 'Warehouse A', lastRestocked: '2024-01-05', batchNumber: 'BA-2024-002' },
  { id: 'PRD003', sku: 'SKU-003', name: 'Printer Paper A4 (500 sheets)', category: 'Office Supplies', quantity: 250, minStock: 100, maxStock: 500, unitPrice: 350, supplier: 'Office Supplies Co', warehouse: 'Warehouse B', lastRestocked: '2024-01-15' },
  { id: 'PRD004', sku: 'SKU-004', name: 'Steel Rod 12mm', category: 'Raw Materials', quantity: 45, minStock: 50, maxStock: 200, unitPrice: 750, supplier: 'Raw Materials Inc', warehouse: 'Warehouse C', lastRestocked: '2024-01-08', batchNumber: 'BA-2024-003' },
  { id: 'PRD005', sku: 'SKU-005', name: 'Copper Wire 2.5mm', category: 'Raw Materials', quantity: 120, minStock: 80, maxStock: 300, unitPrice: 450, supplier: 'Raw Materials Inc', warehouse: 'Warehouse C', lastRestocked: '2024-01-12', batchNumber: 'BA-2024-004' },
  { id: 'PRD006', sku: 'SKU-006', name: 'LED Panel Light 40W', category: 'Electrical', quantity: 5, minStock: 15, maxStock: 75, unitPrice: 1200, supplier: 'Bright Electronics', warehouse: 'Warehouse B', lastRestocked: '2024-01-03' },
  { id: 'PRD007', sku: 'SKU-007', name: 'Safety Helmet', category: 'Safety Equipment', quantity: 78, minStock: 50, maxStock: 200, unitPrice: 450, supplier: 'SafetyFirst Co', warehouse: 'Warehouse A', lastRestocked: '2024-01-18' },
  { id: 'PRD008', sku: 'SKU-008', name: 'Lubricant Oil 5L', category: 'Consumables', quantity: 32, minStock: 25, maxStock: 100, unitPrice: 850, supplier: 'PetroLube Ltd', warehouse: 'Warehouse C', lastRestocked: '2024-01-14', expiryDate: '2025-01-14' },
]

// Mock Vendors
export const mockVendors: Vendor[] = [
  { id: 'V001', name: 'Tech Solutions Pvt Ltd', gstNumber: '27AABCT1234F1Z5', email: 'accounts@techsolutions.com', phone: '+91 98765 43210', address: 'Plot 45, IT Park, Pune 411057', totalInvoices: 24, outstandingAmount: 53100 },
  { id: 'V002', name: 'Office Supplies Co', gstNumber: '27AABCO5678G2Z6', email: 'billing@officesupplies.com', phone: '+91 98765 43211', address: '123 Commercial Street, Mumbai 400001', totalInvoices: 18, outstandingAmount: 14750 },
  { id: 'V003', name: 'Logistics Partners', gstNumber: '27AABLP9012H3Z7', email: 'finance@logisticspartners.com', phone: '+91 98765 43212', address: 'Warehouse Complex, Navi Mumbai 400705', totalInvoices: 36, outstandingAmount: 0 },
  { id: 'V004', name: 'Raw Materials Inc', gstNumber: '27AABRM3456I4Z8', email: 'sales@rawmaterials.com', phone: '+91 98765 43213', address: 'Industrial Area, Bhiwandi 421302', totalInvoices: 42, outstandingAmount: 147500 },
  { id: 'V005', name: 'Marketing Agency', gstNumber: '27AABMA7890J5Z9', email: 'accounts@marketingagency.com', phone: '+91 98765 43214', address: 'Tower B, BKC, Mumbai 400051', totalInvoices: 12, outstandingAmount: 0 },
]

// Mock OCR Documents
export const mockOCRDocuments: OCRDocument[] = [
  { id: 'DOC001', fileName: 'invoice_scan_001.pdf', uploadDate: '2024-01-20 10:30', status: 'approved', confidence: 98.5, originalUrl: '/documents/invoice_scan_001.pdf' },
  { id: 'DOC002', fileName: 'receipt_jan_2024.jpg', uploadDate: '2024-01-20 11:15', status: 'review', confidence: 87.2, originalUrl: '/documents/receipt_jan_2024.jpg' },
  { id: 'DOC003', fileName: 'purchase_order_045.pdf', uploadDate: '2024-01-19 14:45', status: 'processing', confidence: 0, originalUrl: '/documents/purchase_order_045.pdf' },
  { id: 'DOC004', fileName: 'vendor_invoice_tech.pdf', uploadDate: '2024-01-19 09:20', status: 'approved', confidence: 95.8, originalUrl: '/documents/vendor_invoice_tech.pdf' },
  { id: 'DOC005', fileName: 'expense_report.jpg', uploadDate: '2024-01-18 16:30', status: 'rejected', confidence: 45.2, originalUrl: '/documents/expense_report.jpg' },
]

// Mock Audit Logs
export const mockAuditLogs: AuditLog[] = [
  { id: 'AUD001', action: 'Invoice Created', user: 'John Smith', timestamp: '2024-01-20 10:30:45', module: 'Billing', details: 'Created invoice INV-2024-006', ipAddress: '192.168.1.100' },
  { id: 'AUD002', action: 'Stock Updated', user: 'Sarah Johnson', timestamp: '2024-01-20 10:15:22', module: 'Inventory', details: 'Updated stock for SKU-003 (+100 units)', ipAddress: '192.168.1.101' },
  { id: 'AUD003', action: 'Document Approved', user: 'Mike Chen', timestamp: '2024-01-20 09:45:18', module: 'OCR Processing', details: 'Approved OCR document DOC001', ipAddress: '192.168.1.102' },
  { id: 'AUD004', action: 'User Login', user: 'Admin', timestamp: '2024-01-20 09:00:00', module: 'Security', details: 'Successful login', ipAddress: '192.168.1.1' },
  { id: 'AUD005', action: 'Settings Changed', user: 'Admin', timestamp: '2024-01-19 17:30:55', module: 'Settings', details: 'Updated GST configuration', ipAddress: '192.168.1.1' },
  { id: 'AUD006', action: 'Invoice Paid', user: 'Finance Team', timestamp: '2024-01-19 16:20:30', module: 'Billing', details: 'Marked INV-2024-003 as paid', ipAddress: '192.168.1.103' },
  { id: 'AUD007', action: 'Vendor Added', user: 'Procurement', timestamp: '2024-01-19 14:10:15', module: 'Vendors', details: 'Added new vendor: Equipment Suppliers Ltd', ipAddress: '192.168.1.104' },
  { id: 'AUD008', action: 'Report Generated', user: 'John Smith', timestamp: '2024-01-19 11:45:00', module: 'Analytics', details: 'Generated monthly sales report', ipAddress: '192.168.1.100' },
]

// Dashboard metrics
export const dashboardMetrics = {
  revenue: { value: 1247500, change: 12.5, trend: 'up' as const },
  inventoryValue: { value: 3456000, change: -2.3, trend: 'down' as const },
  outstandingPayments: { value: 215350, change: 8.1, trend: 'up' as const },
  lowStockAlerts: { value: 4, change: -25, trend: 'down' as const },
  ocrSuccessRate: { value: 94.2, change: 3.5, trend: 'up' as const },
  aiConfidenceScore: { value: 91.8, change: 1.2, trend: 'up' as const },
  monthlySales: { value: 892000, change: 15.8, trend: 'up' as const },
}

// Chart data
export const revenueChartData = [
  { month: 'Jul', revenue: 720000, expenses: 450000 },
  { month: 'Aug', revenue: 850000, expenses: 520000 },
  { month: 'Sep', revenue: 780000, expenses: 480000 },
  { month: 'Oct', revenue: 920000, expenses: 550000 },
  { month: 'Nov', revenue: 1050000, expenses: 620000 },
  { month: 'Dec', revenue: 1150000, expenses: 680000 },
  { month: 'Jan', revenue: 1247500, expenses: 720000 },
]

export const inventoryMovementData = [
  { date: '01', inbound: 120, outbound: 80 },
  { date: '05', inbound: 85, outbound: 95 },
  { date: '10', inbound: 150, outbound: 110 },
  { date: '15', inbound: 90, outbound: 130 },
  { date: '20', inbound: 200, outbound: 160 },
  { date: '25', inbound: 110, outbound: 90 },
  { date: '30', inbound: 175, outbound: 140 },
]

export const forecastData = [
  { month: 'Feb', actual: null, predicted: 1350000, lower: 1200000, upper: 1500000 },
  { month: 'Mar', actual: null, predicted: 1420000, lower: 1250000, upper: 1590000 },
  { month: 'Apr', actual: null, predicted: 1380000, lower: 1210000, upper: 1550000 },
  { month: 'May', actual: null, predicted: 1550000, lower: 1370000, upper: 1730000 },
  { month: 'Jun', actual: null, predicted: 1620000, lower: 1430000, upper: 1810000 },
]

export const productPerformanceData = [
  { name: 'Industrial Bearing A1', sales: 45000, units: 18 },
  { name: 'Hydraulic Pump HP500', sales: 120000, units: 8 },
  { name: 'Steel Rod 12mm', sales: 67500, units: 90 },
  { name: 'Copper Wire 2.5mm', sales: 36000, units: 80 },
  { name: 'LED Panel Light 40W', sales: 48000, units: 40 },
]

// Notifications
export const mockNotifications = [
  { id: '1', title: 'Low Stock Alert', message: 'LED Panel Light 40W is below minimum stock level', type: 'warning' as const, time: '5 min ago', read: false },
  { id: '2', title: 'Invoice Approved', message: 'INV-2024-001 has been approved by Finance', type: 'success' as const, time: '1 hour ago', read: false },
  { id: '3', title: 'OCR Processing Complete', message: 'Document DOC003 has been processed successfully', type: 'info' as const, time: '2 hours ago', read: true },
  { id: '4', title: 'Payment Received', message: 'Payment of Rs. 92,040 received for INV-2024-003', type: 'success' as const, time: '3 hours ago', read: true },
  { id: '5', title: 'New Vendor Added', message: 'Equipment Suppliers Ltd has been added to the system', type: 'info' as const, time: '5 hours ago', read: true },
]
