"use client"

import { useEffect, useState } from "react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Alert } from "@/lib/types"

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const supabase = getSupabaseBrowserClient()
        const { data, error: queryError } = await supabase
          .from("alerts")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(20)

        if (queryError) throw queryError
        setAlerts(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch alerts")
        console.error("[v0] Error fetching alerts:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchAlerts()

    // Subscribe to real-time updates
    const supabase = getSupabaseBrowserClient()
    const channel = supabase
      .channel("alerts-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "alerts" }, () => {
        fetchAlerts()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return { alerts, loading, error }
}
