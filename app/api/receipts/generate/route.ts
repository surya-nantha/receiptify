import { createServerClient } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get("slug")

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 })
  }

  const supabase = createServerClient()
  const { data: receipt } = await supabase
    .from("receipts")
    .select("*, shop:shops(*)")
    .eq("receipt_url_slug", slug)
    .single()

  if (!receipt) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Receipt - ${receipt.shop.name}</title>
      <style>
        body { font-family: system-ui, sans-serif; max-width: 400px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 15px; margin-bottom: 20px; }
        .shop-name { font-size: 24px; font-weight: bold; }
        .meta { display: flex; justify-content: space-between; font-size: 12px; color: #666; margin-bottom: 15px; }
        table { width: 100%; border-collapse: collapse; font-size: 14px; }
        th { text-align: left; border-bottom: 1px solid #333; padding: 8px 0; }
        td { padding: 8px 0; border-bottom: 1px dashed #ddd; }
        .total { font-size: 18px; font-weight: bold; border-top: 2px solid #333; margin-top: 15px; padding-top: 15px; }
        .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="header">
        ${receipt.shop.logo_url ? `<img src="${receipt.shop.logo_url}" style="max-width: 80px; margin-bottom: 10px;">` : ''}
        <div class="shop-name">${receipt.shop.name}</div>
        ${receipt.shop.address ? `<div>${receipt.shop.address}</div>` : ''}
        ${receipt.shop.gstin ? `<div>GSTIN: ${receipt.shop.gstin}</div>` : ''}
      </div>
      <div class="meta">
        <span>${new Date(receipt.created_at).toLocaleString('en-IN')}</span>
        <span>Receipt #${receipt.receipt_url_slug.slice(-6).toUpperCase()}</span>
      </div>
      <div style="margin-bottom: 15px;">
        <strong>${receipt.customer_name}</strong>
        ${receipt.customer_phone ? `<br>${receipt.customer_phone}` : ''}
      </div>
      <table>
        <tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr>
        ${receipt.items.map((item) => `
          <tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>₹${(item.quantity * item.price).toFixed(2)}</td>
          </tr>
        `).join('')}
      </table>
      <div class="total">
        <div style="display: flex; justify-content: space-between;">
          <span>Total</span>
          <span>₹${receipt.total.toFixed(2)}</span>
        </div>
        <div style="font-size: 12px; font-weight: normal; color: #666; margin-top: 5px;">
          Payment: ${receipt.payment_mode}
        </div>
      </div>
      <div class="footer">
        <p>Thank you for your business!</p>
        <p>Powered by Receiptify</p>
      </div>
      <script>window.print()</script>
    </body>
    </html>
  `

  return new NextResponse(html, {
    headers: { "Content-Type": "text/html" }
  })
}