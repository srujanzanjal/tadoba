"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useDetections } from "@/lib/hooks/use-detections"
import { useSOSAlerts } from "@/lib/hooks/use-sos-alerts"
import { useLanguageStore } from "@/lib/store"
import { Activity, AlertTriangle, Users, TrendingUp } from "lucide-react"

export function AnalyticsCards() {
  const { detections } = useDetections(100)
  const { sosAlerts } = useSOSAlerts()
  const language = useLanguageStore((state) => state.language)

  const stats = [
    {
      title: language === "en" ? "Total Detections" : "एकूण शोध",
      value: detections.length,
      icon: Activity,
      color: "text-primary",
    },
    {
      title: language === "en" ? "Active SOS" : "सक्रिय एसओएस",
      value: sosAlerts.length,
      icon: AlertTriangle,
      color: "text-destructive",
    },
    {
      title: language === "en" ? "This Week" : "या आठवड्यात",
      value: detections.filter((d) => {
        const weekAgo = new Date()
        weekAgo.setDate(weekAgo.getDate() - 7)
        return new Date(d.detected_at) > weekAgo
      }).length,
      icon: TrendingUp,
      color: "text-accent",
    },
    {
      title: language === "en" ? "High Confidence" : "उच्च आत्मविश्वास",
      value: detections.filter((d) => d.confidence >= 90).length,
      icon: Users,
      color: "text-secondary",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
