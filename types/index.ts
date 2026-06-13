export interface Shop {
  id: string
  phone: string
  name: string
  logo_url?: string
  address?: string
  gstin?: string
  created_at: string
}

export interface ReceiptItem {
  name: string
  quantity: number
  price: number
}

export interface Receipt {
  id: string
  shop_id: string
  customer_name: string
  customer_phone?: string
  items: ReceiptItem[]
  total: number
  discount: number
  payment_mode: string
  created_at: string
  receipt_url_slug: string
}

export interface ReceiptWithShop extends Receipt {
  shop: Shop
}