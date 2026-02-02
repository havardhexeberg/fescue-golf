import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle } from 'lucide-react'

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-green-100 mb-6">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>

        <h1 className="text-4xl font-bold mb-4">Takk for din bestilling!</h1>

        <p className="text-lg text-muted-foreground mb-8">
          Vi har mottatt din ordre og sender en bekreftelse til din e-post.
          Dine golfballer vil bli sendt innen 1-3 virkedager.
        </p>

        <div className="bg-slate-100 rounded-lg p-6 mb-8">
          <p className="text-sm text-muted-foreground mb-2">Ordrenummer</p>
          <p className="text-2xl font-mono font-semibold">
            #FESCUE-{Math.floor(Math.random() * 100000)}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/produkter">Fortsett å handle</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/">Tilbake til forsiden</Link>
          </Button>
        </div>

        <div className="mt-12 pt-12 border-t">
          <h3 className="font-semibold mb-4">Hva skjer nå?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="font-semibold mb-2">1. Bekreftelse</div>
              <p className="text-muted-foreground">
                Du mottar en e-post med ordrebekreftelse
              </p>
            </div>
            <div>
              <div className="font-semibold mb-2">2. Sending</div>
              <p className="text-muted-foreground">
                Pakken sendes innen 1-3 virkedager
              </p>
            </div>
            <div>
              <div className="font-semibold mb-2">3. Levering</div>
              <p className="text-muted-foreground">
                Sporingslenke sendes når pakken er på vei
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
