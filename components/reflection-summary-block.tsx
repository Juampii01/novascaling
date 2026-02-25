import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ReflectionSummaryBlock() {
  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-foreground">Reflection & Feedback</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Biggest Win</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed text-foreground">
              Successfully launched the new product tier, resulting in a 28% increase in average deal size. The improved onboarding flow also reduced time-to-value for new clients.
            </p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Next Month Focus</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed text-foreground">
              Expand into the enterprise segment with dedicated support packages. Optimize ad campaigns to improve cost per acquisition and scale YouTube content production.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
