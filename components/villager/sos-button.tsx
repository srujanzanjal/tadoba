"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuthStore, useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { getCurrentLocation } from "@/lib/utils/location"
import { AlertCircle, Mic, MicOff } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function SOSButton() {
  const [isListening, setIsListening] = useState(false)
  const [isActivating, setIsActivating] = useState(false)
  const user = useAuthStore((state) => state.user)
  const language = useLanguageStore((state) => state.language)
  const t = useTranslation(language)
  const { toast } = useToast()
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    // Initialize Web Speech API
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = language === "mr" ? "mr-IN" : "en-US"

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join("")
          .toLowerCase()

        console.log("[v0] Voice transcript:", transcript)

        // Check for SOS keywords
        const sosKeywords = ["help", "sos", "madat", "मदत", "emergency"]
        if (sosKeywords.some((keyword) => transcript.includes(keyword))) {
          handleSOSActivation(transcript)
        }
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error("[v0] Speech recognition error:", event.error)
        setIsListening(false)
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [language])

  const toggleVoiceListening = () => {
    if (!recognitionRef.current) {
      toast({
        title: "Not Supported",
        description: "Voice recognition is not supported in this browser",
        variant: "destructive",
      })
      return
    }

    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      recognitionRef.current.start()
      setIsListening(true)
      toast({
        title: t("sosActive"),
        description: t("sosHelp"),
      })
    }
  }

  const handleSOSActivation = async (transcript?: string) => {
    if (isActivating) return
    setIsActivating(true)

    try {
      const location = await getCurrentLocation()
      const supabase = getSupabaseBrowserClient()

      const { error } = await supabase.from("sos_alerts").insert({
        user_id: user?.id,
        latitude: location.latitude,
        longitude: location.longitude,
        message: "Emergency SOS activated",
        voice_transcript: transcript,
        status: "active",
      })

      if (error) throw error

      toast({
        title: "SOS Activated",
        description: "Emergency services have been notified",
      })

      if (recognitionRef.current) {
        recognitionRef.current.stop()
        setIsListening(false)
      }
    } catch (error) {
      console.error("[v0] SOS activation error:", error)
      toast({
        title: "Error",
        description: "Failed to activate SOS. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsActivating(false)
    }
  }

  return (
    <Card className="border-destructive">
      <CardHeader>
        <CardTitle className="text-destructive">{t("activateSOS")}</CardTitle>
        <CardDescription>{t("sosHelp")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button
            variant="destructive"
            className="flex-1"
            onClick={() => handleSOSActivation()}
            disabled={isActivating}
          >
            <AlertCircle className="h-4 w-4 mr-2" />
            {isActivating ? "Activating..." : "Emergency SOS"}
          </Button>
          <Button
            variant={isListening ? "default" : "outline"}
            size="icon"
            onClick={toggleVoiceListening}
            disabled={isActivating}
          >
            {isListening ? <Mic className="h-4 w-4 animate-pulse" /> : <MicOff className="h-4 w-4" />}
          </Button>
        </div>
        {isListening && (
          <div className="text-sm text-muted-foreground text-center">Listening for emergency keywords...</div>
        )}
      </CardContent>
    </Card>
  )
}
