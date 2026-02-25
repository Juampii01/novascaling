import { useEffect, useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingDown, TrendingUp, Star, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { createClient } from "@/lib/supabaseClient"
import { useSelectedMonth, useActiveClient } from "@/components/dashboard-layout"
import { cn } from "@/lib/utils"

function isNumeric(val: any) {
  return typeof val === "number" && isFinite(val)
}

function getDelta(current: any, previous: any) {
  if (!isNumeric(current) || !isNumeric(previous)) return null
  const diff = current - previous
  const pct = previous === 0 ? null : (diff / previous) * 100
  return { diff, pct }
}

function guessCategory(key: string) {
  const k = key.toLowerCase()
  if (k.includes("revenue") || k.includes("cash") || k.includes("mrr") || k.includes("ad_spend")) return "Finanzas"
  if (k.includes("growth") || k.includes("delta") || k.includes("change") || k.includes("pct")) return "Crecimiento"
  if (k.includes("view") || k.includes("audience") || k.includes("reach")) return "Audiencia"
  if (k.includes("client") || k.includes("deal") || k.includes("sale")) return "Ventas"
  if (k.includes("email") || k.includes("post") || k.includes("content")) return "Contenido"
  return "Otras"
}

export function ExecutiveOverviewBlock() {
  const [report, setReport] = useState<any | null>(null)
  const [prevReport, setPrevReport] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const ctxMonth = useSelectedMonth()
  const activeClientId = useActiveClient()
  const effectiveMonth = ctxMonth ?? "2025-12"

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
        let monthValue: string | null = null
        if (/^\d{4}-\d{2}$/.test(effectiveMonth)) monthValue = `${effectiveMonth}-01`
        if (!monthValue && /^\d{4}-\d{2}-\d{2}$/.test(effectiveMonth)) monthValue = effectiveMonth
        if (!monthValue) throw new Error(`Mes inválido: ${effectiveMonth}`)
        const { data: rows, error: rErr } = await supabase
          .from("monthly_reports")
          .select("*")
          .eq("client_id", activeClientId)
          .lte("month", monthValue)
          .order("month", { ascending: false })
          .limit(2)
        if (rErr) throw rErr
        const current = rows?.[0] ?? null
        const previous = rows?.[1] ?? null
        setReport(current)
        setPrevReport(previous)
      } catch (e: any) {
        setReport(null)
        setPrevReport(null)
        setError(e?.message ?? "Error cargando métricas")
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [effectiveMonth, activeClientId])

  const metrics = useMemo(() => {
    if (!report) return []
    return Object.entries(report)
      .filter(([k, v]) => isNumeric(v) && v !== null && v !== undefined)
      .map(([k, v]) => {
        const prev = prevReport?.[k]
        const delta = getDelta(v, prev)
        return {
          key: k,
          value: v,
          delta,
          category: guessCategory(k),
        }
      })
  }, [report, prevReport])

  // Agrupar por categoría
  const grouped = useMemo(() => {
    const out: Record<string, typeof metrics> = {}
    for (const m of metrics) {
      out[m.category] = out[m.category] || []
      out[m.category].push(m)
    }
    return out
  }, [metrics])

  // Ordenar categorías: Finanzas, Crecimiento, Audiencia, Ventas, Contenido, Otras
  const categoryOrder = ["Finanzas", "Crecimiento", "Audiencia", "Ventas", "Contenido", "Otras"]

  // Seleccionar métricas clave para el banner
  const heroMetrics = metrics
    .filter((m) => ["Finanzas", "Crecimiento"].includes(m.category))
    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))
    .slice(0, 4)

  // El resto para el grid
  const gridMetrics = metrics.filter((m) => !heroMetrics.includes(m))

  return (
    <section className="relative">
      {/* Fondo animado tipo aurora con glassmorphism */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0e7490] opacity-90 animate-pulse-slow">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-cyan-400/20 via-transparent to-transparent blur-2xl animate-move-bg" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-orange-400/20 via-transparent to-transparent blur-2xl animate-move-bg2" />
      </div>

      {loading && <p className="text-white/60">Cargando métricas…</p>}
      {error && <p className="text-red-400">{error}</p>}
      {!loading && !error && metrics.length === 0 && (
        <p className="text-white/60">No hay métricas cargadas para este mes.</p>
      )}

      {/* Banner de métricas clave con glassmorphism y animaciones */}
      <div className="grid gap-6 mb-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {heroMetrics.map((m, i) => (
          <div
            key={m.key}
            className={cn(
              "relative overflow-hidden rounded-3xl border border-cyan-400/30 bg-white/10 backdrop-blur-xl shadow-2xl",
              "transition-all duration-300 hover:scale-[1.04] hover:shadow-cyan-400/30",
              "min-h-[150px] flex flex-col justify-between group animate-fade-in"
            )}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-orange-400/30 to-cyan-400/20 rounded-full blur-2xl opacity-60 animate-pulse-slow" />
            <CardContent className="p-8 flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <Star className="h-8 w-8 text-orange-400 drop-shadow-lg animate-spin-slow" />
                <span className="text-5xl font-extrabold tracking-tight text-white animate-count-up">
                  {m.value.toLocaleString()}
                </span>
              </div>
              <div className="mt-2 text-lg font-semibold text-white/90 tracking-wide capitalize drop-shadow">
                {m.key.replace(/_/g, " ")}
              </div>
              {m.delta && (
                <div className={cn(
                  "flex items-center gap-1 text-base font-medium mt-2",
                  m.delta.diff < 0 ? "text-red-300" : "text-emerald-300"
                )}>
                  {m.delta.diff < 0 ? <ArrowDownRight className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                  <span>{m.delta.diff > 0 ? "+" : ""}{m.delta.diff.toLocaleString()}</span>
                  {m.delta.pct !== null && (
                    <span className="ml-1">({m.delta.pct > 0 ? "+" : ""}{Math.round(m.delta.pct)}%)</span>
                  )}
                </div>
              )}
            </CardContent>
          </div>
        ))}
      </div>

      {/* Grid tipo mosaic/masonry para el resto, con glassmorphism y hover 3D */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr">
        {categoryOrder.map((cat) =>
          gridMetrics.filter((m) => m.category === cat).map((m, i) => (
            <div
              key={m.key}
              className={cn(
                "relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-lg shadow-xl",
                "transition-transform duration-300 hover:scale-[1.03] hover:rotate-1 hover:shadow-cyan-400/20",
                cat === "Finanzas" ? "lg:col-span-2" : "",
                cat === "Crecimiento" ? "sm:col-span-2" : ""
              )}
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <CardContent className="p-6 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-white drop-shadow-lg animate-count-up">
                    {m.value.toLocaleString()}
                  </span>
                  {m.delta && (
                    <span className={cn(
                      "flex items-center gap-1 text-xs font-medium",
                      m.delta.diff < 0 ? "text-red-300" : "text-emerald-300"
                    )}>
                      {m.delta.diff < 0 ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
                      <span>{m.delta.diff > 0 ? "+" : ""}{m.delta.diff.toLocaleString()}</span>
                      {m.delta.pct !== null && (
                        <span className="ml-1">({m.delta.pct > 0 ? "+" : ""}{Math.round(m.delta.pct)}%)</span>
                      )}
                    </span>
                  )}
                </div>
                <div className="mt-1 text-sm text-zinc-300 capitalize tracking-wide">
                  {m.key.replace(/_/g, " ")}
                </div>
              </CardContent>
              {/* Sparkline demo (placeholder) */}
              <div className="absolute bottom-3 right-4 opacity-40">
                <svg width="60" height="18"><polyline points="0,15 10,10 20,12 30,7 40,10 50,5 60,8" fill="none" stroke="#22d3ee" strokeWidth="2" /></svg>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
