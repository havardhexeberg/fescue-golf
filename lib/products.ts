export type ProductTier = 'premium' | 'mid' | 'entry'
export type ProductCategory = 'balls' | 'accessories'

export interface ProductSpecs {
  construction: string
  cover: string
  compression: number
  dimples: number
}

export interface Product {
  id: string
  slug: string
  name: string
  category: ProductCategory
  tier?: ProductTier
  price: number
  comparePrice?: number
  description: string
  longDescription: string
  specs?: ProductSpecs
  comparable?: string
  handicap?: string
  features: string[]
  images: string[]
  rating: number
  reviewCount: number
}

export const products: Product[] = [
  // Golf Balls
  {
    id: '1',
    slug: 'tour-pro',
    name: 'Tour Pro',
    category: 'balls',
    tier: 'premium',
    price: 399,
    comparePrice: 699,
    description: 'Premium golfball som matcher de beste. Uretan-dekke og 4-lags konstruksjon.',
    longDescription: 'Laget med samme teknologi som brukes av tour-spillere. Uretan-dekke for maksimal spin rundt green. Myk følelse. Lang distanse.',
    specs: {
      construction: '4-lags',
      cover: 'Uretan',
      compression: 85,
      dimples: 352,
    },
    comparable: 'Titleist Pro V1',
    handicap: '0-15',
    features: [
      'Uretan-dekke for maksimal spin',
      '4-lags konstruksjon for optimal kontroll',
      '352 dimpler for stabil flyveбана',
      'Kompresjon 85 - perfekt for swing speed 90+ mph',
      'Sammenlignbar med Titleist Pro V1'
    ],
    images: [
      'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=800&fit=crop',
    ],
    rating: 4.9,
    reviewCount: 312,
  },
  {
    id: '2',
    slug: 'game-plus',
    name: 'Game Plus',
    category: 'balls',
    tier: 'mid',
    price: 299,
    comparePrice: 499,
    description: 'Perfekt balanse mellom pris og ytelse. 3-lags konstruksjon.',
    longDescription: 'Game Plus gir deg proff-følelse uten proff-prisen. 3-lags konstruksjon med ionomer-dekke som gir god kontroll og holdbarhet.',
    specs: {
      construction: '3-lags',
      cover: 'Ionomer (soft)',
      compression: 75,
      dimples: 332,
    },
    comparable: 'Titleist Tour Soft',
    handicap: '10-25',
    features: [
      'Myk ionomer-dekke',
      '3-lags konstruksjon',
      'Moderat kompresjon (75)',
      'Perfekt for handicap 10-25',
      'Sammenlignbar med Titleist Tour Soft'
    ],
    images: [
      'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=800&fit=crop',
    ],
    rating: 4.7,
    reviewCount: 248,
  },
  {
    id: '3',
    slug: 'distance',
    name: 'Distance',
    category: 'balls',
    tier: 'entry',
    price: 199,
    comparePrice: 349,
    description: 'Holdbar og lang. Perfekt for treningsrunder og nybegynnere.',
    longDescription: 'Distance er designet for maksimal lengde og holdbarhet. 2-lags konstruksjon med surlyn-dekke som tåler mye.',
    specs: {
      construction: '2-lags',
      cover: 'Surlyn (holdbar)',
      compression: 90,
      dimples: 320,
    },
    comparable: 'Wilson Ultra',
    handicap: '20+',
    features: [
      'Surlyn-dekke for maksimal holdbarhet',
      '2-lags konstruksjon',
      'Høy kompresjon for ekstra distanse',
      'Perfekt for nybegynnere',
      'Tåler mer enn premium-baller'
    ],
    images: [
      'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=800&fit=crop',
    ],
    rating: 4.5,
    reviewCount: 189,
  },
  // Accessories
  {
    id: '4',
    slug: 'ball-marker-set',
    name: 'Ball Marker Set',
    category: 'accessories',
    price: 149,
    description: 'Magnetisk hatteклips med 3 premium ball markers i stål.',
    longDescription: 'Elegant ball marker set med magnetisk hatteклips. Inkluderer 3 markers i børstet stål.',
    features: [
      'Magnetisk hatteклips',
      '3 markers i børstet stål',
      'Lett å feste på caps eller visors',
      'Moderne design'
    ],
    images: [
      'https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?w=800&h=800&fit=crop',
    ],
    rating: 4.8,
    reviewCount: 124,
  },
  {
    id: '5',
    slug: 'golf-towel',
    name: 'Mikrofiberhåndkle',
    category: 'accessories',
    price: 179,
    description: 'Premium mikrofiberhåndkle med karabinkrok. Moderne FESCUE design.',
    longDescription: 'Praktisk mikrofiberhåndkle i høy kvalitet. Absorberer vann effektivt og tørker raskt. Med karabinkrok for enkel festing på bag.',
    features: [
      'Mikrofiber for rask tørking',
      'Karabinkrok inkludert',
      'FESCUE logo-design',
      'Størrelse: 40x60cm'
    ],
    images: [
      'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&h=800&fit=crop',
    ],
    rating: 4.6,
    reviewCount: 87,
  },
  {
    id: '6',
    slug: 'tee-pack-bamboo',
    name: 'Bambus Tees (40 stk)',
    category: 'accessories',
    price: 89,
    description: 'Miljøvennlige bambus-tees. Sterke og holdbare.',
    longDescription: 'Bærekraftige tees laget av bambus. Biologisk nedbrytbare og like sterke som plast-tees.',
    features: [
      '40 stk tees',
      '100% bambus - miljøvennlig',
      'Biologisk nedbrytbar',
      'Lengde: 70mm'
    ],
    images: [
      'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=800&fit=crop',
    ],
    rating: 4.4,
    reviewCount: 156,
  },
]

export const testimonials = [
  {
    name: 'Lars Hansen',
    handicap: 8,
    quote: 'Jeg merker ingen forskjell fra Pro V1, men halverer utgiftene mine. Tour Pro er helt fantastisk!',
    rating: 5,
    location: 'Oslo',
  },
  {
    name: 'Marte Olsen',
    handicap: 14,
    quote: 'Game Plus er perfekt for mitt spill. God følelse og flott pris.',
    rating: 5,
    location: 'Bergen',
  },
  {
    name: 'Erik Johansen',
    handicap: 22,
    quote: 'Distance-ballene holder lenge og flyr langt. Topp for oss som mister mange baller!',
    rating: 5,
    location: 'Trondheim',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter(p => p.category === category)
}

export function getProductsByTier(tier: ProductTier): Product[] {
  return products.filter(p => p.tier === tier)
}
