import Link from 'next/link'
import { Facebook, Instagram, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t bg-slate-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-bold text-xl text-forest">FESCUE</h3>
            <p className="text-sm text-muted-foreground">
              Premium golfballer til ærlige priser. Spill med de beste ballene uten å betale for markedsføring og mellommenn.
            </p>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h4 className="font-semibold">Butikk</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/produkter" className="text-muted-foreground hover:text-forest">
                  Alle Produkter
                </Link>
              </li>
              <li>
                <Link href="/produkter?category=balls" className="text-muted-foreground hover:text-forest">
                  Golfballer
                </Link>
              </li>
              <li>
                <Link href="/produkter?category=accessories" className="text-muted-foreground hover:text-forest">
                  Tilbehør
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold">Selskap</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/om-oss" className="text-muted-foreground hover:text-forest">
                  Om Oss
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="text-muted-foreground hover:text-forest">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link href="/frakt" className="text-muted-foreground hover:text-forest">
                  Frakt & Retur
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Følg Oss</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-forest">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-forest">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="mailto:hei@fescue.no" className="text-muted-foreground hover:text-forest">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <div className="pt-4">
              <p className="text-sm text-muted-foreground">
                <Mail className="h-4 w-4 inline mr-2" />
                hei@fescue.no
              </p>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">
            © 2026 FESCUE. Alle rettigheter reservert.
          </p>
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <Link href="/personvern" className="hover:text-forest">
              Personvern
            </Link>
            <Link href="/vilkar" className="hover:text-forest">
              Vilkår
            </Link>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-wrap justify-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                ✓
              </div>
              <span>Trygg betaling</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                ✓
              </div>
              <span>Fri frakt over 500 kr</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                ✓
              </div>
              <span>30 dagers retur</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                ✓
              </div>
              <span>Norsk kundeservice</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
