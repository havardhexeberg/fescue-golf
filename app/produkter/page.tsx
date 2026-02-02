'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { products, ProductCategory } from '@/lib/products'
import { ProductGrid } from '@/components/product/product-grid'
import { Button } from '@/components/ui/button'

export default function ProduktPage() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category') as ProductCategory | null

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>(
    categoryParam || 'all'
  )

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') {
      return products
    }
    return products.filter(p => p.category === selectedCategory)
  }, [selectedCategory])

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Alle Produkter
        </h1>
        <p className="text-lg text-muted-foreground">
          Premium golfballer og tilbehør til ærlige priser
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Button
          variant={selectedCategory === 'all' ? 'default' : 'outline'}
          onClick={() => setSelectedCategory('all')}
        >
          Alle
        </Button>
        <Button
          variant={selectedCategory === 'balls' ? 'default' : 'outline'}
          onClick={() => setSelectedCategory('balls')}
        >
          Golfballer
        </Button>
        <Button
          variant={selectedCategory === 'accessories' ? 'default' : 'outline'}
          onClick={() => setSelectedCategory('accessories')}
        >
          Tilbehør
        </Button>
      </div>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Viser {filteredProducts.length} {filteredProducts.length === 1 ? 'produkt' : 'produkter'}
        </p>
      </div>

      {/* Product Grid */}
      <ProductGrid products={filteredProducts} />
    </div>
  )
}
