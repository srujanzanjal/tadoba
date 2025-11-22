"use client"

import { useEffect, useState } from "react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { SOSAlert } from "@/lib/types"

export function useSOSAlerts() {
  const [sosAlerts, setSosAlerts] = useState<SOSAlert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSOSAlerts = async () => {
      try {
        const supabase = getSupabaseBrowserClient()
        const { data, error: queryError } = await supabase
          .from("sos_alerts")
          .select("*")
          .eq("status", "active")
          .order("created_at", { ascending: false })

        if (queryError) throw queryError
        setSosAlerts(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch SOS alerts")
        console.error("[v0] Error fetching SOS alerts:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchSOSAlerts()

    // Subscribe to real-time updates
    const supabase = getSupabaseBrowserClient()
    const channel = supabase
      .channel("sos-alerts-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "sos_alerts" }, () => {
        fetchSOSAlerts()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return { sosAlerts, loading, error }
}
