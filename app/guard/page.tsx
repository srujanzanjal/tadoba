"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { Navbar } from "@/components/layout/navbar"
import { DetectionCard } from "@/components/villager/detection-card"
import { DetectionForm } from "@/components/guard/detection-form"
import { SOSMonitor } from "@/components/guard/sos-monitor"
import { useDetections } from "@/lib/hooks/use-detections"
import { useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2 } from "lucide-react"

export default function GuardDashboard() {
  const { detections, loading } = useDetections(20)
  const language = useLanguageStore((state) => state.language)
  const t = useTranslation(language)

  return (
    <ProtectedRoute allowedRoles={["guard"]}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">{language === "en" ? "Guard Dashboard" : "रक्षक डॅशबोर्ड"}</h1>
            <p className="text-muted-foreground">
              {language === "en"
                ? "Monitor wildlife activity and respond to emergencies"
                : "वन्यजीव क्रियाकलाप निरीक्षण करा आणि आपत्कालीन परिस्थितीला प्रतिसाद द्या"}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <DetectionForm />

              <Tabs defaultValue="detections" className="w-full">
                <TabsList className="grid w-full grid-cols-1">
                  <TabsTrigger value="detections">{t("detections")}</TabsTrigger>
                </TabsList>

                <TabsContent value="detections" className="space-y-4 mt-6">
                  {loading ? (
                    <div className="flex items-center justify-center py-12">
                      <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                  ) : detections.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      {language === "en" ? "No detections yet" : "अद्याप कोणतेही शोध नाहीत"}
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {detections.map((detection) => (
                        <DetectionCard key={detection.id} detection={detection} showExactLocation={true} />
                      ))}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>

            <div>
              <SOSMonitor />
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
