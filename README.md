# FESCUE Golf - E-handel for Premium Golfballer

En moderne e-handelsplattform bygget med Next.js 14, TypeScript, og TailwindCSS.

## 🏌️ Om Prosjektet

FESCUE er en nettbutikk som selger premium golfballer til ærlige priser. Konseptet er inspirert av direct-to-consumer modellen, hvor vi kutter ut mellommenn og dyre markedsføringskampanjer for å tilby samme kvalitet som Titleist Pro V1 til halv pris.

## 🚀 Komme i gang

### Forutsetninger

- Node.js 18+ (du har v25.5.0 installert)
- npm 8+ (du har v11.8.0 installert)

### Installasjon

Avhengighetene er allerede installert. For å reinstallere:

```bash
npm install
```

### Kjøre utviklingsserver

```bash
npm run dev
```

Åpne [http://localhost:3000](http://localhost:3000) (eller 3001 hvis 3000 er opptatt) i nettleseren din.

### Bygge for produksjon

```bash
npm run build
npm start
```

## 📁 Prosjektstruktur

```
golfball-shop/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout med providers
│   ├── page.tsx                 # Homepage
│   ├── produkter/
│   │   ├── page.tsx             # Produktlisting
│   │   └── [slug]/page.tsx      # Produktdetalj
│   ├── kasse/page.tsx           # Checkout
│   ├── bestilling-bekreftet/    # Order confirmation
│   └── om-oss/page.tsx          # About page
│
├── components/
│   ├── ui/                      # shadcn/ui komponenter
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── sheet.tsx
│   │   └── tabs.tsx
│   ├── layout/
│   │   ├── header.tsx           # Header med navigation
│   │   └── footer.tsx           # Footer
│   ├── product/
│   │   ├── product-card.tsx     # Produktkort
│   │   └── product-grid.tsx     # Produktgrid
│   ├── cart/
│   │   ├── cart-drawer.tsx      # Handlekurv drawer
│   │   └── cart-item.tsx        # Cart item komponent
│   └── home/
│       ├── hero.tsx             # Hero seksjon
│       ├── featured-products.tsx
│       └── testimonials.tsx
│
├── lib/
│   ├── products.ts              # Produktdata og typer
│   ├── cart-context.tsx         # Shopping cart state
│   └── utils.ts                 # Utility funksjoner
│
└── public/
    └── images/                  # Statiske bilder
```

## ✨ Funksjoner

### Implementert

- ✅ Moderne, responsivt design med TailwindCSS
- ✅ Full e-handel funksjonalitet
  - Produktlisting med filtering
  - Produktdetaljsider med bildegalleri og tabs
  - Shopping cart med localStorage persistence
  - Cart drawer (slide-in fra høyre)
  - Checkout flow med mock payment
- ✅ Animasjoner med Framer Motion
- ✅ shadcn/ui komponenter
- ✅ TypeScript for type-safety
- ✅ SEO-optimalisert med Next.js metadata
- ✅ Responsive navigation med mobile menu

### Produkter

**Golfballer (3 tiers):**
1. **Tour Pro** (399 kr) - Premium tier, sammenlignbar med Titleist Pro V1
2. **Game Plus** (299 kr) - Mellom tier, sammenlignbar med Tour Soft
3. **Distance** (199 kr) - Entry tier, holdbar og lang

**Tilbehør:**
- Ball Marker Set
- Mikrofiberhåndkle
- Bambus Tees

## 🎨 Design

### Fargepalett

- **Forest Green** (#0D3B2E) - Primærfarge
- **Electric Lime** (#C4FF0E) - Aksentfarge
- **Slate** (#475569) - Nøytral farge
- **White** (#FFFFFF) - Bakgrunn

### Typografi

- **Font**: Inter (Google Fonts)
- **Headings**: Bold, tight tracking
- **Body**: Normal weight, relaxed leading

## 🛒 Shopping Flow

1. **Bla gjennom produkter** på homepage eller produktside
2. **Legg til i handlekurv** - cart drawer åpnes automatisk
3. **Juster antall** i cart drawer
4. **Gå til kassen** - fyll ut leveringsinfo
5. **Velg betalingsmetode** (Vipps/Kort/Klarna - mock)
6. **Fullfør bestilling** - se bekreftelsesside

## 📦 Teknologi Stack

- **Framework**: Next.js 14 (App Router)
- **Språk**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Animasjoner**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Context API
- **Persistence**: localStorage

## 🔧 Utvikling

### Legg til nye produkter

Rediger `lib/products.ts`:

```typescript
{
  id: '7',
  slug: 'nytt-produkt',
  name: 'Nytt Produkt',
  category: 'balls',
  tier: 'premium',
  price: 299,
  description: '...',
  // ... resten av feltene
}
```

### Endre farger

Rediger `tailwind.config.ts` for å endre fargepaletten.

### Legge til nye sider

Opprett en ny mappe i `app/` og legg til `page.tsx`:

```typescript
// app/ny-side/page.tsx
export default function NySide() {
  return <div>Min nye side</div>
}
```

## 🚀 Neste Steg (Forbedringer)

### Prioritert

1. **Backend Integration**
   - Koble til ekte database (PostgreSQL/Supabase)
   - API routes for produkter, ordrer
   - Brukerautentisering

2. **Betaling**
   - Integrer Vipps API
   - Integrer Stripe for korttransaksjoner
   - Integrer Klarna

3. **Produktbilder**
   - Erstatt placeholder-bilder med ekte produktbilder
   - Legg til 360° produktvisning

4. **Admin Panel**
   - Dashboard for å administrere produkter
   - Ordrehåndtering
   - Kundeadministrasjon

### Fremtidige Features

- [ ] Brukerkontoer og innlogging
- [ ] Order tracking
- [ ] Produktanmeldelser (ikke bare mock)
- [ ] Favorittliste / Wishlist
- [ ] Produktsammenligningsside
- [ ] Subscription / Refill program
- [ ] Personalisering av baller (navn, nummer)
- [ ] Gift cards
- [ ] Referral program
- [ ] Blogg / Content marketing
- [ ] Email marketing integration
- [ ] Analytics og conversion tracking

## 📱 Testing

### Manuell Testing Checklist

- [ ] Test på desktop (Chrome, Safari, Firefox)
- [ ] Test på mobile devices
- [ ] Test shopping flow end-to-end
- [ ] Test cart persistence (refresh siden)
- [ ] Test responsive navigation
- [ ] Test alle links i footer
- [ ] Verifiser at alle bilder laster
- [ ] Test checkout flow

## 🎯 Performance

- Next.js Image optimization aktivert
- Lazy loading av bilder
- Framer Motion animasjoner optimalisert
- localStorage for rask cart access

## 📄 Lisens

Dette er et demo-prosjekt laget for FESCUE konseptet.

## 📞 Kontakt

For spørsmål om prosjektet, kontakt hei@fescue.no

---

**Utviklet med Claude Code** 🤖
