"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { Alert as AlertType } from "@/lib/types"
import { useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { AlertTriangle, Info, AlertCircle, XCircle } from "lucide-react"

interface AlertBannerProps {
  alert: AlertType
}

export function AlertBanner({ alert }: AlertBannerProps) {
  const language = useLanguageStore((state) => state.language)
  const t = useTranslation(language)

  const severityConfig = {
    low: { icon: Info, variant: "default" as const, color: "text-blue-600" },
    medium: { icon: AlertCircle, variant: "default" as const, color: "text-yellow-600" },
    high: { icon: AlertTriangle, variant: "default" as const, color: "text-orange-600" },
    critical: { icon: XCircle, variant: "destructive" as const, color: "text-red-600" },
  }

  const config = severityConfig[alert.severity]
  const Icon = config.icon

  return (
    <Alert variant={config.variant} className="mb-4">
      <Icon className={`h-4 w-4 ${config.color}`} />
      <AlertTitle className="font-semibold">
        {t(alert.severity)} {t("alerts")}
      </AlertTitle>
      <AlertDescription>{alert.message}</AlertDescription>
      <div className="text-xs text-muted-foreground mt-1">{new Date(alert.created_at).toLocaleString()}</div>
    </Alert>
  )
}
