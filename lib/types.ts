export type UserRole = "villager" | "guard" | "admin"
export type AnimalType = "tiger" | "leopard" | "sloth_bear" | "wild_boar" | "elephant" | "other"
export type AlertSeverity = "low" | "medium" | "high" | "critical"
export type SOSStatus = "active" | "resolved" | "false_alarm"

export interface UserProfile {
  id: string
  email: string
  full_name: string
  phone?: string
  village?: string
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Detection {
  id: string
  animal_type: AnimalType
  confidence: number
  latitude: number
  longitude: number
  image_url?: string
  notes?: string
  detected_by?: string
  detected_at: string
  created_at: string
}

export interface Alert {
  id: string
  detection_id?: string
  severity: AlertSeverity
  message: string
  radius_km: number
  created_by?: string
  created_at: string
  expires_at?: string
}

export interface SOSAlert {
  id: string
  user_id?: string
  latitude: number
  longitude: number
  message?: string
  voice_transcript?: string
  status: SOSStatus
  created_at: string
  resolved_at?: string
  resolved_by?: string
}
