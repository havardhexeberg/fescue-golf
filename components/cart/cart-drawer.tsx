'use client'

import Link from 'next/link'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet'
import { CartItem } from './cart-item'
import { formatPrice } from '@/lib/utils'
import { ShoppingBag } from 'lucide-react'

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, totalPrice } = useCart()

  const shippingThreshold = 500
  const shippingCost = totalPrice >= shippingThreshold ? 0 : 79

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent className="flex flex-col w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Handlekurv ({items.length})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="font-semibold text-lg mb-2">Handlekurven er tom</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Legg til produkter for å fortsette
            </p>
            <Button asChild onClick={closeCart}>
              <Link href="/produkter">Se produkter</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-auto">
              <div className="divide-y">
                {items.map((item) => (
                  <CartItem
                    key={item.product.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              {totalPrice < shippingThreshold && (
                <div className="bg-lime/10 border border-lime/20 rounded-lg p-3 text-sm">
                  <p className="text-forest">
                    Kjøp for <strong>{formatPrice(shippingThreshold - totalPrice)}</strong> til
                    for å få fri frakt! 🎉
                  </p>
                </div>
              )}

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Delsum</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Frakt</span>
                  <span>{shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}</span>
                </div>
                <div className="flex justify-between font-semibold text-base pt-2 border-t">
                  <span>Totalt</span>
                  <span>{formatPrice(totalPrice + shippingCost)}</span>
                </div>
              </div>

              <SheetFooter className="flex-col gap-2 sm:flex-col">
                <Button asChild size="lg" className="w-full" onClick={closeCart}>
                  <Link href="/kasse">Til kassen</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={closeCart}
                >
                  <Link href="/produkter">Fortsett å handle</Link>
                </Button>
              </SheetFooter>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
