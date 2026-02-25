
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DashboardWelcomePage() {
  return (
    <DashboardLayout>
      <div className="relative flex flex-col items-center justify-center min-h-[60vh] py-12">
        {/* Fondo animado radial */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.12),transparent_70%)] animate-pulse" />
        <Card className="relative z-10 max-w-xl w-full text-center p-10 shadow-2xl border-2 border-accent/30 backdrop-blur-lg">
          <div className="flex flex-col items-center gap-4 mb-6">
            <div className="rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-500 p-1 shadow-lg">
              <img src="/logo.png" alt="Nova Scaling Logo" className="w-20 h-20 rounded-full bg-white" />
            </div>
            <span className="text-xs uppercase tracking-widest text-accent font-semibold">Nova Scaling</span>
          </div>
          <h1 className="text-4xl font-extrabold mb-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text animate-gradient">¡Bienvenido!</h1>
          <p className="text-muted-foreground mb-6 text-lg">
            Centraliza tus métricas, herramientas y reportes clave en un solo lugar.<br />
            <span className="text-accent">Explora, crece e innova.</span>
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Link href="/datos"><Button variant="secondary" className="shadow-md hover:scale-105">Ver Métricas</Button></Link>
            <Link href="/tools"><Button variant="secondary" className="shadow-md hover:scale-105">Herramientas</Button></Link>
            <Link href="/calendar"><Button variant="secondary" className="shadow-md hover:scale-105">Agenda</Button></Link>
            <Link href="/market-intelligence"><Button variant="secondary" className="shadow-md hover:scale-105">Market Intelligence</Button></Link>
          </div>
        </Card>
        {/* Elemento decorativo animado */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-500 opacity-20 blur-3xl animate-spin-slow rounded-full" />
      </div>
    </DashboardLayout>
  )
}
