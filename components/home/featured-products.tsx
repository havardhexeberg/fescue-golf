'use client'

import { products } from '@/lib/products'
import { ProductCard } from '@/components/product/product-card'
import { motion } from 'framer-motion'

export function FeaturedProducts() {
  const golfBalls = products.filter(p => p.category === 'balls')

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Våre Golfballer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tre tiers av premium golfballer. Fra nybegynner til tour-spiller. Alle til en brøkdel av prisen for etablerte merker.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {golfBalls.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
