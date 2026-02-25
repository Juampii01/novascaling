import { MetricsSection } from "@/components/metrics-section"
import { useSelectedMonth, useActiveClient } from "@/components/dashboard-layout"
import { useEffect, useState, useMemo } from "react"
import { createClient } from "@/lib/supabaseClient"

export function DashboardMetricsBlock() {
  const [metrics, setMetrics] = useState(null)
  const [annualMetrics, setAnnualMetrics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const selectedMonth = useSelectedMonth() ?? "2025-12"
  const activeClientId = useActiveClient()
  const monthValue = useMemo(() => {
    if (/^\d{4}-\d{2}$/.test(selectedMonth)) return `${selectedMonth}-01`
    return selectedMonth
  }, [selectedMonth])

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
        const clientId = activeClientId
        if (!clientId) throw new Error("No hay cliente activo seleccionado")
        const { data: report, error: rErr } = await supabase
          .from("monthly_reports")
          .select("*")
          .eq("client_id", clientId)
          .eq("month", monthValue)
          .maybeSingle()
        if (rErr) throw rErr
        if (mounted) setMetrics(report)
      } catch (e) {
        if (mounted) setError(e.message)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [selectedMonth, activeClientId, monthValue])

  return (
    <MetricsSection metrics={metrics} loading={loading} error={error} />
  )
}
