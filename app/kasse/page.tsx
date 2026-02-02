'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatPrice } from '@/lib/utils'
import { ShoppingBag, CreditCard, Smartphone } from 'lucide-react'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'vipps' | 'card' | 'klarna'>('vipps')

  const shippingThreshold = 500
  const shippingCost = totalPrice >= shippingThreshold ? 0 : 79
  const total = totalPrice + shippingCost

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Mock payment process
    setTimeout(() => {
      clearCart()
      router.push('/bestilling-bekreftet')
    }, 2000)
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-4">Handlekurven er tom</h1>
          <p className="text-muted-foreground mb-6">
            Legg til produkter for å fortsette til kassen
          </p>
          <Button asChild>
            <Link href="/produkter">Se produkter</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Kasse</h1>

      <form onSubmit={handleCheckout}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>Kontaktinformasjon</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">E-post</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-forest"
                    placeholder="din@epost.no"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card>
              <CardHeader>
                <CardTitle>Leveringsadresse</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Fornavn</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-forest"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Etternavn</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-forest"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Adresse</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-forest"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Postnummer</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-forest"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Poststed</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-forest"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle>Betalingsmetode</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('vipps')}
                  className={`w-full flex items-center gap-3 p-4 border-2 rounded-lg transition-colors ${
                    paymentMethod === 'vipps' ? 'border-forest bg-forest/5' : 'border-gray-200'
                  }`}
                >
                  <Smartphone className="h-6 w-6" />
                  <span className="font-medium">Vipps</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full flex items-center gap-3 p-4 border-2 rounded-lg transition-colors ${
                    paymentMethod === 'card' ? 'border-forest bg-forest/5' : 'border-gray-200'
                  }`}
                >
                  <CreditCard className="h-6 w-6" />
                  <span className="font-medium">Kort</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('klarna')}
                  className={`w-full flex items-center gap-3 p-4 border-2 rounded-lg transition-colors ${
                    paymentMethod === 'klarna' ? 'border-forest bg-forest/5' : 'border-gray-200'
                  }`}
                >
                  <span className="font-semibold text-lg">K</span>
                  <span className="font-medium">Klarna</span>
                </button>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Ordre sammendrag</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Items */}
                <div className="space-y-3 max-h-64 overflow-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-3">
                      <div className="relative h-16 w-16 rounded bg-slate-100">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover rounded"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.quantity} x {formatPrice(item.product.price)}
                        </p>
                      </div>
                      <p className="font-semibold text-sm">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Delsum</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Frakt</span>
                    <span>{shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold pt-2 border-t">
                    <span>Totalt</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Behandler...' : 'Fullfør kjøp'}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  🔒 Sikker betaling med SSL-kryptering
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}
