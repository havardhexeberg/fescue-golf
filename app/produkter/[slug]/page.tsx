'use client'

import { use, useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { getProductBySlug } from '@/lib/products'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/utils'
import { ShoppingCart, Star, Minus, Plus, CheckCircle } from 'lucide-react'

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const product = getProductBySlug(slug)
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!product) {
    notFound()
  }

  const handleAddToCart = () => {
    addItem(product, quantity)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-100">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative aspect-square rounded-md overflow-hidden bg-slate-100 border-2 transition-all ${
                  selectedImage === index ? 'border-forest' : 'border-transparent'
                }`}
              >
                <Image
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            {product.tier && (
              <p className="text-sm text-muted-foreground capitalize mb-2">
                {product.tier === 'premium' && 'Premium tier'}
                {product.tier === 'mid' && 'Mellom tier'}
                {product.tier === 'entry' && 'Entry tier'}
              </p>
            )}
            <h1 className="text-4xl font-bold tracking-tight">{product.name}</h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-lime text-lime'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({product.reviewCount} anmeldelser)
            </span>
          </div>

          {/* Price */}
          <div>
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-4xl font-bold text-forest">
                {formatPrice(product.price)}
              </span>
              {product.comparePrice && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(product.comparePrice)}
                  </span>
                  <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                    Spar {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}%
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {Math.round(product.price / 12)} kr per ball
            </p>
          </div>

          <p className="text-lg leading-relaxed">{product.longDescription}</p>

          {/* Quantity Selector */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium">Antall:</label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-3">
              <Button size="lg" className="w-full" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Legg i handlekurv - {formatPrice(product.price * quantity)}
              </Button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-3 pt-6 border-t">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Fri frakt over 500 kr</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>30 dagers retur</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Trygg betaling</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Norsk kundeservice</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="oversikt" className="w-full">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="oversikt">Oversikt</TabsTrigger>
            {product.specs && <TabsTrigger value="specs">Spesifikasjoner</TabsTrigger>}
            <TabsTrigger value="anmeldelser">Anmeldelser ({product.reviewCount})</TabsTrigger>
          </TabsList>

          <TabsContent value="oversikt" className="mt-6 space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Om {product.name}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {product.longDescription}
              </p>
            </div>

            {product.handicap && (
              <div className="bg-lime/10 border border-lime/20 rounded-lg p-6">
                <h4 className="font-semibold mb-2">Anbefalt for</h4>
                <p className="text-sm">Handicap: {product.handicap}</p>
              </div>
            )}

            <div>
              <h4 className="font-semibold mb-3">Funksjoner</h4>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {product.comparable && (
              <div className="bg-slate-100 rounded-lg p-6">
                <h4 className="font-semibold mb-2">Sammenlignbar med</h4>
                <p className="text-sm text-muted-foreground">{product.comparable}</p>
              </div>
            )}
          </TabsContent>

          {product.specs && (
            <TabsContent value="specs" className="mt-6">
              <div className="bg-white rounded-lg border">
                <table className="w-full">
                  <tbody className="divide-y">
                    <tr>
                      <td className="px-6 py-4 font-medium text-sm">Konstruksjon</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {product.specs.construction}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-medium text-sm">Dekke</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {product.specs.cover}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-medium text-sm">Kompresjon</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {product.specs.compression}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-medium text-sm">Dimpler</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {product.specs.dimples}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TabsContent>
          )}

          <TabsContent value="anmeldelser" className="mt-6">
            <div className="text-center py-12">
              <Star className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">
                {product.rating} stjerner
              </h3>
              <p className="text-muted-foreground">
                Basert på {product.reviewCount} anmeldelser
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
