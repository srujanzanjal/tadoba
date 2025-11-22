"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Detection } from "@/lib/types"
import { useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { MapPin, Calendar } from "lucide-react"
import { blurCoordinates } from "@/lib/utils/location"

interface DetectionCardProps {
  detection: Detection
  showExactLocation?: boolean
}

export function DetectionCard({ detection, showExactLocation = false }: DetectionCardProps) {
  const language = useLanguageStore((state) => state.language)
  const t = useTranslation(language)

  const location = showExactLocation
    ? { lat: detection.latitude, lon: detection.longitude }
    : blurCoordinates(detection.latitude, detection.longitude)

  const animalColors: Record<string, string> = {
    tiger: "bg-orange-500",
    leopard: "bg-yellow-500",
    sloth_bear: "bg-amber-700",
    wild_boar: "bg-gray-600",
    elephant: "bg-gray-500",
    other: "bg-blue-500",
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{t(detection.animal_type)}</CardTitle>
          <Badge className={animalColors[detection.animal_type] || "bg-primary"}>
            {detection.confidence}% confidence
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {detection.image_url && (
          <img
            src={detection.image_url || "/placeholder.svg"}
            alt={detection.animal_type}
            className="w-full h-48 object-cover rounded-md"
          />
        )}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>
            {location.lat.toFixed(2)}, {location.lon.toFixed(2)}
            {!showExactLocation && " (approximate)"}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{new Date(detection.detected_at).toLocaleString()}</span>
        </div>
        {detection.notes && <p className="text-sm mt-2">{detection.notes}</p>}
      </CardContent>
    </Card>
  )
}
