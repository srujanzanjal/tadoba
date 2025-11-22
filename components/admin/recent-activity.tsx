"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useDetections } from "@/lib/hooks/use-detections"
import { useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { Clock, MapPin } from "lucide-react"

export function RecentActivity() {
  const { detections } = useDetections(10)
  const language = useLanguageStore((state) => state.language)
  const t = useTranslation(language)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{language === "en" ? "Recent Activity" : "अलीकडील क्रियाकलाप"}</CardTitle>
        <CardDescription>{language === "en" ? "Latest wildlife detections" : "नवीनतम वन्यजीव शोध"}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {detections.slice(0, 5).map((detection) => (
            <div key={detection.id} className="flex items-start gap-4 pb-4 border-b last:border-0">
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{t(detection.animal_type)}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  <span>
                    {detection.latitude.toFixed(2)}, {detection.longitude.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{new Date(detection.detected_at).toLocaleString()}</span>
                </div>
              </div>
              <div className="text-sm font-medium">{detection.confidence}%</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
