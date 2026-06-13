import ReceiptForm from "@/components/receipt-form"

export default function NewReceiptPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-4 py-3">
        <h1 className="text-lg font-semibold">Receiptify</h1>
      </header>
      <main className="py-6">
        <ReceiptForm />
      </main>
    </div>
  )
}