"use client"
import { useState, useMemo } from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ExecutiveOverviewBlock } from "@/components/executive-overview-block"
import { DashboardMetricsBlock } from "@/components/dashboard-metrics-block"
import { AllMetricsBlock } from "@/components/all-metrics-block"
import { ChannelsBlock } from "@/components/channels-block"
import { ReflectionBlock } from "@/components/reflection-block"
import { SalesBlock } from "@/components/sales-block"

const BLOCKS = [
  { key: "allmetrics", label: "All Metrics", component: <AllMetricsBlock /> },
  { key: "channels", label: "Canales", component: <ChannelsBlock /> },
  { key: "reflections", label: "Reflection & Feedback", component: <ReflectionBlock /> },
  { key: "sales", label: "Ventas", component: <SalesBlock /> },
]

export function GlobalOverview() {
  const [tab, setTab] = useState("all")

  // Memoize blocks to avoid unnecessary re-renders
  const blocks = useMemo(() => {
    if (tab === "all") {
      return [
        { key: "executive-overview", label: "Executive Overview", component: <ExecutiveOverviewBlock /> },
      ]
    }
    const found = BLOCKS.find((b) => b.key === tab)
    return found ? [{ ...found, label: found.label }] : []
  }, [tab])

  return (
    <section className="w-full">
      <Tabs value={tab} onValueChange={setTab} className="mb-6 animate-fade-in">
        <TabsList className="mb-4">
          <TabsTrigger value="all">Todas</TabsTrigger>
          <TabsTrigger value="allmetrics">All Metrics</TabsTrigger>
          <TabsTrigger value="channels">Canales</TabsTrigger>
          <TabsTrigger value="reflections">Reflexiones</TabsTrigger>
          <TabsTrigger value="sales">Ventas</TabsTrigger>
        </TabsList>
        <TabsContent value={tab} forceMount>
          <div className={`grid gap-8 ${blocks.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {blocks.map((b) => (
              <div key={b.key} className="col-span-1 animate-fade-in">
                {b.component}
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  )
}
