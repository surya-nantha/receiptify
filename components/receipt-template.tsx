"use client"

import { Shop, Receipt, ReceiptItem } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Share2, Phone, MapPin, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ReceiptTemplateProps {
  receipt: Receipt
  shop: Shop
}

export default function ReceiptTemplate({ receipt, shop }: ReceiptTemplateProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleDownload = () => {
    // Trigger PDF download via API
    window.open(`/api/receipts/generate?slug=${receipt.receipt_url_slug}`, '_blank')
    // Track for Novus
    if (typeof window !== 'undefined' && (window as any).novus) {
      (window as any).novus.track('pdf_downloaded')
    }
  }

  const handleShare = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url)
    // Track for Novus
    if (typeof window !== 'undefined' && (window as any).novus) {
      (window as any).novus.track('receipt_shared')
    }
  }

  const subtotal = receipt.items.reduce((sum: number, item: ReceiptItem) => 
    sum + (item.quantity * item.price), 0
  )

  return (
    <div className="max-w-md mx-auto p-4">
      <Card className="border-2">
        <CardHeader className="text-center border-b pb-4">
          {shop.logo_url && (
            <img 
              src={shop.logo_url} 
              alt={shop.name} 
              className="w-16 h-16 mx-auto mb-2 object-contain"
            />
          )}
          <CardTitle className="text-xl font-bold">{shop.name}</CardTitle>
          {shop.address && (
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <MapPin className="w-3 h-3" />
              {shop.address}
            </p>
          )}
          {shop.gstin && (
            <p className="text-xs text-muted-foreground">GSTIN: {shop.gstin}</p>
          )}
        </CardHeader>

        <CardContent className="space-y-4 pt-4">
          {/* Receipt Meta */}
          <div className="flex justify-between text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(receipt.created_at)}
            </span>
            <span>Receipt #{receipt.receipt_url_slug.slice(-6).toUpperCase()}</span>
          </div>

          {/* Customer */}
          <div className="bg-muted rounded-lg p-3">
            <p className="font-medium">{receipt.customer_name}</p>
            {receipt.customer_phone && (
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <Phone className="w-3 h-3" />
                {receipt.customer_phone}
              </p>
            )}
          </div>

          {/* Items Table */}
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th className="text-left py-2">Item</th>
                <th className="text-center py-2">Qty</th>
                <th className="text-right py-2">Price</th>
                <th className="text-right py-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {receipt.items.map((item: ReceiptItem, index: number) => (
                <tr key={index} className="border-b border-dashed">
                  <td className="py-2">{item.name}</td>
                  <td className="text-center py-2">{item.quantity}</td>
                  <td className="text-right py-2">₹{item.price.toFixed(2)}</td>
                  <td className="text-right py-2">₹{(item.quantity * item.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            {receipt.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-₹{receipt.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total</span>
              <span>₹{receipt.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Payment Mode</span>
              <span className="font-medium">{receipt.payment_mode}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-4 border-t">
            <p className="text-xs text-muted-foreground">Thank you for your business!</p>
            <p className="text-xs text-muted-foreground mt-1">Powered by Receiptify</p>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" className="flex-1" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button variant="outline" className="flex-1" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}