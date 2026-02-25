"use client"

import { X, BarChart3, Radio, DollarSign, MessageSquare, Wrench, CalendarDays } from "lucide-react"
import { Lock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useContext } from "react"
import { DashboardLayout } from "./dashboard-layout"

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navigation = [
  { name: "Monthly Metrics", href: "/datos", icon: BarChart3 },
  { name: "Tools", href: "/tools", icon: Wrench },
  { name: "Agenda", href: "/calendar", icon: CalendarDays },
  { name: "Market Intelligence", href: "/market-intelligence", icon: BarChart3, disabled: true },
]

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()
  // Obtener el rol del usuario desde el contexto de DashboardLayout
  // (Si no existe contexto, fallback a null)
  let userRole: string | null = null
  try {
    // DashboardLayout pone userRole en el estado global, lo buscamos si existe
    // @ts-ignore
    userRole = window.__DASHBOARD_USER_ROLE__ || null
  } catch {}
  const isAdmin = (userRole ?? "").toLowerCase() === "admin"

  return (
    <>
      {/* Mobile Overlay */}
      {open && <div className="fixed inset-0 z-40 bg-black/80 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-64 border-r border-sidebar-border bg-sidebar transition-transform duration-200 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-6">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="text-primary text-lg font-extrabold tracking-widest drop-shadow-sm">
              NOVA
            </span>
            <span className="rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-primary px-3 py-1 text-xs font-black tracking-widest text-white shadow-md border border-primary/30 uppercase animate-pulse">
              SCALING
            </span>
          </div>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="space-y-1 p-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
              // Siempre deshabilitado para todos (como antes)
            if (item.disabled) {
              return (
                <div
                  key={item.name}
                  title="Muy pronto: Inteligencia de Mercado IA para análisis competitivo"
                  className="select-none"
                >
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 opacity-50 cursor-not-allowed hover:bg-transparent text-white"
                    disabled
                  >
                    <item.icon className="h-4 w-4 text-orange-400" />
                    <span className="text-white">{item.name}</span>
                    <Lock className="h-4 w-4 ml-auto text-gray-400" />
                  </Button>
                </div>
              )
            }
            return (
              <Link key={item.name} href={item.href} onClick={onClose}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 transition-all duration-200 group",
                    isActive
                      ? "bg-muted text-primary font-semibold shadow-sm border border-border"
                      : "text-sidebar-foreground/80 hover:bg-muted hover:text-primary",
                  )}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted border border-border">
                    <Icon className="h-5 w-5 text-primary/80 group-hover:text-primary transition-all duration-200" />
                  </span>
                  <span className="font-medium tracking-wide">{item.name}</span>
                </Button>
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-4 left-4 right-4 text-xs text-sidebar-foreground/40">
          Nova Scaling Dashboard
        </div>
      </aside>
    </>
  )
}
