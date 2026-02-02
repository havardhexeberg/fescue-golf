'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forest via-forest-100 to-lime-300 text-white">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" />

      <div className="relative container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Spill med de beste ballene.{' '}
              <span className="text-lime">Betal halv pris.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl mb-8 text-white/90"
          >
            Vi importerer premium golfballer direkte fra produsent og selger dem til deg uten mellommenn. Samme kvalitet som Titleist Pro V1, men til en ærlig pris.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button asChild size="xl" variant="lime">
              <Link href="/produkter">
                Se ballene
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline" className="bg-white/10 hover:bg-white/20 border-white text-white">
              <Link href="#sammenligning">
                Sammenlign med Pro V1
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 flex flex-wrap gap-8 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-lime flex items-center justify-center text-forest font-bold">
                ✓
              </div>
              <span>30% billigere</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-lime flex items-center justify-center text-forest font-bold">
                ✓
              </div>
              <span>Samme kvalitet</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-lime flex items-center justify-center text-forest font-bold">
                ✓
              </div>
              <span>Norsk service</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
