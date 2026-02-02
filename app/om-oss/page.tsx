import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Target, Heart, TrendingDown } from 'lucide-react'

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-forest to-forest-100 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Vi gjør golf mer tilgjengelig
            </h1>
            <p className="text-xl text-white/90">
              FESCUE ble startet med en enkel ide: Hvorfor skal golfere betale dobbelt opp for samme kvalitet?
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Vår historie</h2>
            <div className="prose prose-lg max-w-none space-y-4 text-muted-foreground">
              <p>
                Som ivrige golfere var vi frustrerte over prisene på premium golfballer. Vi visste at kvaliteten var der, men vi betalte også for massiv markedsføring, tour-sponsing og mellommenn.
              </p>
              <p>
                Så vi gjorde noe med det. Vi tok kontakt med de samme fabrikkene som produserer for de store merkene, testet hundrevis av prototyper, og fant frem til golfballer som matcher - og i noen tilfeller overgår - premium-alternativene.
              </p>
              <p>
                Ved å kutte ut mellommenn, dyre markedsføringskampanjer og tour-sponsing, kan vi tilby samme kvalitet til halv pris. Enkelt og greit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Våre verdier</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime mb-4">
                <TrendingDown className="h-8 w-8 text-forest" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ærlige priser</h3>
              <p className="text-muted-foreground">
                Vi tror på transparens. Du betaler for produktet, ikke markedsføring og mellommenn.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime mb-4">
                <Target className="h-8 w-8 text-forest" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Kvalitet først</h3>
              <p className="text-muted-foreground">
                Vi går ingen kompromisser på kvalitet. Våre baller matcher de beste i markedet.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime mb-4">
                <Heart className="h-8 w-8 text-forest" />
              </div>
              <h3 className="text-xl font-semibold mb-2">For golfere</h3>
              <p className="text-muted-foreground">
                Vi er selv golfere og lager produkter vi selv vil bruke. Enkel sak.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Keep Prices Low */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Hvordan holder vi prisene lave?</h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-forest text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Direkte fra produsent</h3>
                  <p className="text-muted-foreground">
                    Vi jobber direkte med fabrikken, uten grossister eller distributører i mellom.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-forest text-white flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Minimal markedsføring</h3>
                  <p className="text-muted-foreground">
                    Vi bruker ikke millioner på TV-reklame og tour-sponsing. Fornøyde kunder er vår beste markedsføring.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-forest text-white flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Online-first</h3>
                  <p className="text-muted-foreground">
                    Ved å selge primært online unngår vi dyre butikklokaler og kan holde prisene nede.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-forest text-white flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Volumkjøp</h3>
                  <p className="text-muted-foreground">
                    Vi bestiller store volumer som gir oss bedre priser fra fabrikken. Besparelsen gir vi videre til deg.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-forest to-forest-100 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Klar til å spare penger?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Test våre golfballer i dag. 30 dagers pengene-tilbake-garanti hvis du ikke er fornøyd.
          </p>
          <Button asChild size="xl" variant="lime">
            <Link href="/produkter">
              Se våre golfballer
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
