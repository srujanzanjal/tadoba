"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useSOSAlerts } from "@/lib/hooks/use-sos-alerts"
import { useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { useToast } from "@/hooks/use-toast"
import { AlertCircle, MapPin, Clock, CheckCircle } from "lucide-react"
import { useAuthStore } from "@/lib/store"

export function SOSMonitor() {
  const { sosAlerts, loading } = useSOSAlerts()
  const language = useLanguageStore((state) => state.language)
  const t = useTranslation(language)
  const { toast } = useToast()
  const user = useAuthStore((state) => state.user)

  const handleResolve = async (alertId: string) => {
    try {
      const supabase = getSupabaseBrowserClient()
      const { error } = await supabase
        .from("sos_alerts")
        .update({
          status: "resolved",
          resolved_at: new Date().toISOString(),
          resolved_by: user?.id,
        })
        .eq("id", alertId)

      if (error) throw error

      toast({
        title: "Success",
        description: "SOS alert marked as resolved",
      })
    } catch (error) {
      console.error("[v0] Error resolving SOS:", error)
      toast({
        title: "Error",
        description: "Failed to resolve SOS alert",
        variant: "destructive",
      })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-destructive" />
          {language === "en" ? "Active SOS Alerts" : "सक्रिय एसओएस सूचना"}
        </CardTitle>
        <CardDescription>
          {language === "en"
            ? "Emergency alerts requiring immediate attention"
            : "तात्काळ लक्ष देण्याची गरज असलेल्या आपत्कालीन सूचना"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-center py-4 text-muted-foreground">{t("loading")}</div>
        ) : sosAlerts.length === 0 ? (
          <div className="text-center py-4 text-muted-foreground">
            {language === "en" ? "No active SOS alerts" : "कोणत्याही सक्रिय एसओएस सूचना नाहीत"}
          </div>
        ) : (
          <div className="space-y-4">
            {sosAlerts.map((alert) => (
              <div key={alert.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <Badge variant="destructive">
                    {t("status")}: {alert.status}
                  </Badge>
                  <Button size="sm" variant="outline" onClick={() => handleResolve(alert.id)}>
                    <CheckCircle className="h-4 w-4 mr-1" />
                    {language === "en" ? "Resolve" : "निराकरण करा"}
                  </Button>
                </div>

                {alert.message && <p className="text-sm font-medium">{alert.message}</p>}

                {alert.voice_transcript && (
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">{language === "en" ? "Voice:" : "आवाज:"}</span>{" "}
                    {alert.voice_transcript}
                  </div>
                )}

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>
                      {alert.latitude.toFixed(4)}, {alert.longitude.toFixed(4)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{new Date(alert.created_at).toLocaleString()}</span>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  onClick={() =>
                    window.open(`https://www.google.com/maps?q=${alert.latitude},${alert.longitude}`, "_blank")
                  }
                >
                  {language === "en" ? "View on Map" : "नकाशावर पहा"}
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
