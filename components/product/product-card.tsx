'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/lib/products'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/lib/cart-context'
import { Star, ShoppingCart } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
  }

  return (
    <Link href={`/produkter/${product.slug}`}>
      <Card className="h-full overflow-hidden group hover:shadow-lg transition-shadow">
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.comparePrice && (
            <div className="absolute top-3 right-3 bg-lime text-forest text-xs font-bold px-2 py-1 rounded">
              SPAR {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}%
            </div>
          )}
        </div>

        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-lg">{product.name}</h3>
              {product.tier && (
                <p className="text-xs text-muted-foreground capitalize">
                  {product.tier === 'premium' && 'Premium'}
                  {product.tier === 'mid' && 'Mellom'}
                  {product.tier === 'entry' && 'Nybegynner'}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 mb-2">
            <Star className="h-3 w-3 fill-lime text-lime" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          </div>

          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-forest">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.comparePrice)}
              </span>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button
            className="w-full"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Legg i kurv
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}
