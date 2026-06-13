import { createServerClient } from "@/lib/supabase"
import ReceiptTemplate from "@/components/receipt-template"
import { notFound } from "next/navigation"

export default async function PublicReceiptPage({ 
  params 
}: { 
  params: { slug: string } 
}) {
  const supabase = createServerClient()

  const { data: receipt } = await supabase
    .from("receipts")
    .select("*, shop:shops(*)")
    .eq("receipt_url_slug", params.slug)
    .single()

  if (!receipt) {
    notFound()
  }

  return <ReceiptTemplate receipt={receipt} shop={receipt.shop} />
}