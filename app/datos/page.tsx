"use client"
import { MonthSelector } from "@/components/month-selector"
import { DashboardLayout, useSelectedMonth } from "@/components/dashboard-layout"
import { GlobalOverview } from "@/components/global-overview"
import { Button } from "@/components/ui/button"

  const monthCtx = useSelectedMonth()
  return (
    <DashboardLayout>
      <div className="min-h-[calc(100vh-4rem)] bg-background flex flex-col items-center py-8 px-2 sm:px-4">
        <div className="w-full max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <h1 className="text-3xl font-bold text-primary text-center md:text-left">Monthly Metrics</h1>
            <div className="flex justify-center md:justify-end">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Mes:</span>
                <MonthSelector
                  value={monthCtx?.selectedMonth ?? undefined}
                  onChange={monthCtx?.setSelectedMonth}
                  enabledMonths={monthCtx?.enabledMonths ?? []}
                />
              </div>
              <Button
                variant="outline"
                className="gap-2 text-orange-400 hover:text-orange-300 border-orange-400/30 hover:bg-orange-400/10"
                onClick={() => window.location.reload()}
                title="Refrescar métricas"
              >
                Refrescar
              </Button>
            </div>
          </div>
          <GlobalOverview />
        </div>
      </div>
    </DashboardLayout>
  )
}
