"use client"

import { useEffect, useState } from "react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Detection } from "@/lib/types"

export function useDetections(limit = 10) {
  const [detections, setDetections] = useState<Detection[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDetections = async () => {
      try {
        const supabase = getSupabaseBrowserClient()
        const { data, error: queryError } = await supabase
          .from("detections")
          .select("*")
          .order("detected_at", { ascending: false })
          .limit(limit)

        if (queryError) throw queryError
        setDetections(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch detections")
        console.error("[v0] Error fetching detections:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchDetections()

    // Subscribe to real-time updates
    const supabase = getSupabaseBrowserClient()
    const channel = supabase
      .channel("detections-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "detections" }, () => {
        fetchDetections()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [limit])

  return { detections, loading, error }
}
