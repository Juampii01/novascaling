import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Sparkles } from "lucide-react"

type Tool = {
  name: string
  description: string
  href: string
}

function ToolsSection({
  title,
  subtitle,
  variant,
  tools,
}: {
  title: string
  subtitle: string
  variant: "gpt" | "form"
  tools: Tool[]
}) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-muted-foreground">{subtitle}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {tools.map((t) => (
          <Card key={t.href} className="relative overflow-hidden border-white/10 bg-black/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                {variant === "gpt" ? (
                  <Sparkles className="h-5 w-5 text-cyan-400" />
                ) : (
                  <FileText className="h-5 w-5 text-cyan-400" />
                )}
                {t.name}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{t.description}</p>

              <Button
                asChild
                size="sm"
                className="w-full bg-cyan-400 text-black hover:bg-cyan-300"
              >
                <Link href={t.href} target="_blank" rel="noreferrer">
                  {variant === "gpt" ? "Abrir en ChatGPT" : "Abrir formulario"}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

export function ToolsView() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background py-8 px-4">
      <h1 className="text-3xl font-bold text-primary mb-8">Herramientas</h1>

      <ToolsSection
        title="Smart Scale Tools"
        subtitle="Herramientas internas para ejecutar, operar y escalar"
        variant="gpt"
        tools={[
          {
            name: "Ann IA 1.0",
            description:
              "IA estratégica para ganar claridad y foco al implementar el Ecosistema Circular y escalar tu negocio de forma simple y alineada.",
            href:
              "https://chatgpt.com/g/g-695abe5acb4c8191a4092a38da71c883",
          },
          {
            name: "Coach de Autoridad de Contenido",
            description:
              "GPT para auditar el contenido y reforzar autoridad, claridad y posicionamiento.",
            href:
              "https://chatgpt.com/g/g-6954b071cfe88191ad231a5959498ae7-coach-de-autoridad-de-contenido",
          },
          {
            name: "Smart Scale Email Engine",
            description:
              "GPT para convertir videos de YouTube y scripts en emails listos para enviar.",
            href:
              "https://chatgpt.com/g/g-6954a6883b6c8191abb16fee1fe44200-smart-scale-email-engine",
          },
          {
            name: "Simple Offer Builder",
            description:
              "GPT para crear la oferta simple: estructura, promesa, entregables y posicionamiento.",
            href:
              "https://chatgpt.com/g/g-695470be71ec8191b89266dbd1948663-simple-offer-builder",
          },
          {
            name: "DM Close Coach — Setting Flow",
            description:
              "GPT para armar el setting flow de DMs y mejorar el cierre por conversación.",
            href:
              "https://chatgpt.com/g/g-69541576dd98819189c7b14b046cc897-dm-close-coach-by-smart-scale",
          },
          {
            name: "Monthly Report",
            description:
              "Formulario mensual para completar una vez al mes con el reporte del mes anterior.",
            href:
              "https://airtable.com/appRJNO1KYgg2A5NZ/pagcUJ9vMsfMNBZBh/form",
          },
        ]}
      />
    </div>
  )
}