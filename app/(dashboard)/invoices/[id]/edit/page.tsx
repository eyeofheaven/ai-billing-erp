import { redirect } from 'next/navigation'

interface EditInvoicePageProps {
  params: Promise<{
    id: string
  }>
}

export default async function EditInvoicePage({ params }: EditInvoicePageProps) {
  const { id } = await params
  redirect(`/invoices/${id}`)
}
