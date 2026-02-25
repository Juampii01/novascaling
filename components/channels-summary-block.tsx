import { useSelectedMonth, useActiveClient } from "@/components/dashboard-layout"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabaseClient"

function fmtShortK(v: number | null | undefined) {
  if (v === null || v === undefined) return "—"
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`
  return v.toLocaleString()
}
function fmtNumber(v: number | null | undefined) {
  if (v === null || v === undefined) return "—"
  return v.toLocaleString()
}

export function ChannelsSummaryBlock() {
  const ctxMonth = useSelectedMonth()
  const activeClientId = useActiveClient()
  const selectedMonth = ctxMonth ?? "2025-12"
  const [report, setReport] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const supabase = createClient()
        const { data: { user }, error: userErr } = await supabase.auth.getUser()
        if (userErr) throw userErr
        if (!user) throw new Error("No session")
        if (!activeClientId) throw new Error("No hay cliente activo seleccionado")
        const monthValue = /^\d{4}-\d{2}$/.test(selectedMonth) ? `${selectedMonth}-01` : selectedMonth
        const { data, error: rErr } = await supabase
          .from("monthly_reports")
          .select("short_followers,short_reach,short_posts,yt_subscribers,yt_monthly_audience,yt_views,yt_videos,email_subscribers,email_new_subscribers")
          .eq("client_id", activeClientId)
          .eq("month", monthValue)
          .maybeSingle()
        if (rErr) throw rErr
        if (mounted) setReport(data ?? null)
      } catch (e: any) {
        if (mounted) {
          setReport(null)
          setError(e?.message ?? "Error cargando métricas")
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [selectedMonth, activeClientId])

  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-foreground">Rendimiento por canal</h2>
      {loading && <p className="mb-4 text-white/60">Cargando métricas del mes…</p>}
      {error && <p className="mb-4 text-red-400">{error}</p>}
      {!loading && !error && !report && (
        <p className="mb-4 text-white/60">No hay reporte cargado para este mes.</p>
      )}
      <div className="space-y-6">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-base font-medium">Canal de formato corto</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="text-2xl font-bold text-foreground">{fmtShortK(report?.short_followers)}</div>
                <div className="text-sm text-muted-foreground">Seguidores</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{fmtShortK(report?.short_reach)}</div>
                <div className="text-sm text-muted-foreground">Alcance</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{fmtNumber(report?.short_posts)}</div>
                <div className="text-sm text-muted-foreground">Publicaciones</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-base font-medium">Formato largo (YouTube)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="text-2xl font-bold text-foreground">{fmtShortK(report?.yt_subscribers)}</div>
                <div className="text-sm text-muted-foreground">Suscriptores</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{fmtShortK(report?.yt_monthly_audience)}</div>
                <div className="text-sm text-muted-foreground">Audiencia mensual</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{fmtShortK(report?.yt_views)}</div>
                <div className="text-sm text-muted-foreground">Vistas</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{fmtNumber(report?.yt_videos)}</div>
                <div className="text-sm text-muted-foreground">Videos publicados</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-base font-medium">Email Marketing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="text-2xl font-bold text-foreground">{fmtShortK(report?.email_subscribers)}</div>
                <div className="text-sm text-muted-foreground">Suscriptores</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{fmtShortK(report?.email_new_subscribers)}</div>
                <div className="text-sm text-muted-foreground">Nuevos suscriptores</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
