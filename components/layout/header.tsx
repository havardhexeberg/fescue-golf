'use client'

import Link from 'next/link'
import { ShoppingCart, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { useState } from 'react'

export function Header() {
  const { totalItems, openCart } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="font-bold text-2xl tracking-tight text-forest">
            FESCUE
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link
            href="/produkter"
            className="transition-colors hover:text-forest"
          >
            Produkter
          </Link>
          <Link
            href="/produkter?category=balls"
            className="transition-colors hover:text-forest"
          >
            Golfballer
          </Link>
          <Link
            href="/produkter?category=accessories"
            className="transition-colors hover:text-forest"
          >
            Tilbehør
          </Link>
          <Link
            href="/om-oss"
            className="transition-colors hover:text-forest"
          >
            Om Oss
          </Link>
        </nav>

        {/* Cart Button */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={openCart}
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-lime text-xs font-bold text-forest">
                {totalItems}
              </span>
            )}
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container mx-auto flex flex-col space-y-4 px-4 py-4">
            <Link
              href="/produkter"
              className="text-sm font-medium transition-colors hover:text-forest"
              onClick={() => setMobileMenuOpen(false)}
            >
              Produkter
            </Link>
            <Link
              href="/produkter?category=balls"
              className="text-sm font-medium transition-colors hover:text-forest"
              onClick={() => setMobileMenuOpen(false)}
            >
              Golfballer
            </Link>
            <Link
              href="/produkter?category=accessories"
              className="text-sm font-medium transition-colors hover:text-forest"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tilbehør
            </Link>
            <Link
              href="/om-oss"
              className="text-sm font-medium transition-colors hover:text-forest"
              onClick={() => setMobileMenuOpen(false)}
            >
              Om Oss
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
