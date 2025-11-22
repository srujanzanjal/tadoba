"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { Navbar } from "@/components/layout/navbar"
import { DetectionCard } from "@/components/villager/detection-card"
import { AlertBanner } from "@/components/villager/alert-banner"
import { SOSButton } from "@/components/villager/sos-button"
import { KnowledgeBase } from "@/components/villager/knowledge-base"
import { useDetections } from "@/lib/hooks/use-detections"
import { useAlerts } from "@/lib/hooks/use-alerts"
import { useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2 } from "lucide-react"

export default function VillagerDashboard() {
  const { detections, loading: detectionsLoading } = useDetections(10)
  const { alerts, loading: alertsLoading } = useAlerts()
  const language = useLanguageStore((state) => state.language)
  const t = useTranslation(language)

  const activeAlerts = alerts.filter((alert) => {
    if (!alert.expires_at) return true
    return new Date(alert.expires_at) > new Date()
  })

  return (
    <ProtectedRoute allowedRoles={["villager"]}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">{t("dashboard")}</h1>
            <p className="text-muted-foreground">
              {language === "en"
                ? "Stay informed about wildlife activity in your area"
                : "तुमच्या क्षेत्रातील वन्यजीव क्रियाकलापांबद्दल माहिती मिळवा"}
            </p>
          </div>

          {/* Active Alerts */}
          {activeAlerts.length > 0 && (
            <div className="mb-6">
              {activeAlerts.slice(0, 3).map((alert) => (
                <AlertBanner key={alert.id} alert={alert} />
              ))}
            </div>
          )}

          {/* SOS Button */}
          <div className="mb-6">
            <SOSButton />
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="detections" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="detections">{t("recentDetections")}</TabsTrigger>
              <TabsTrigger value="knowledge">{t("knowledge")}</TabsTrigger>
            </TabsList>

            <TabsContent value="detections" className="space-y-4 mt-6">
              {detectionsLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : detections.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  {language === "en" ? "No recent detections" : "अलीकडील शोध नाहीत"}
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {detections.map((detection) => (
                    <DetectionCard key={detection.id} detection={detection} showExactLocation={false} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="knowledge" className="mt-6">
              <KnowledgeBase />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ProtectedRoute>
  )
}
