import { createServerClient } from "@/lib/supabase"
import { nanoid } from "nanoid"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customerName, customerPhone, items, discount, paymentMode, total } = body

    // For hackathon: use a mock shop ID (create one shop manually in Supabase first)
    const MOCK_SHOP_ID = "0d895630-6638-47f8-b96d-41dd526abf06"

    const supabase = createServerClient()
    const slug = nanoid(10)

    const { data, error } = await supabase
      .from("receipts")
      .insert({
        shop_id: MOCK_SHOP_ID,
        customer_name: customerName,
        customer_phone: customerPhone,
        items,
        discount,
        payment_mode: paymentMode,
        total,
        receipt_url_slug: slug
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ success: true, slug: data.receipt_url_slug })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { success: false, error: "Failed to create receipt" },
      { status: 500 }
    )
  }
}