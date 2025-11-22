"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuthStore, useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { getCurrentLocation } from "@/lib/utils/location"
import { useToast } from "@/hooks/use-toast"
import { Upload, MapPin } from "lucide-react"
import type { AnimalType } from "@/lib/types"

export function DetectionForm() {
  const [animalType, setAnimalType] = useState<AnimalType>("tiger")
  const [confidence, setConfidence] = useState("90")
  const [notes, setNotes] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [latitude, setLatitude] = useState("")
  const [longitude, setLongitude] = useState("")
  const [loading, setLoading] = useState(false)
  const user = useAuthStore((state) => state.user)
  const language = useLanguageStore((state) => state.language)
  const t = useTranslation(language)
  const { toast } = useToast()

  const handleGetLocation = async () => {
    try {
      const location = await getCurrentLocation()
      setLatitude(location.latitude.toString())
      setLongitude(location.longitude.toString())
      toast({
        title: "Location Retrieved",
        description: "Current location has been set",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get location. Please enter manually.",
        variant: "destructive",
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = getSupabaseBrowserClient()
      let imageUrl = null

      // Upload image if provided
      if (imageFile) {
        const fileExt = imageFile.name.split(".").pop()
        const fileName = `${Math.random()}.${fileExt}`
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("detections")
          .upload(fileName, imageFile)

        if (uploadError) throw uploadError

        const {
          data: { publicUrl },
        } = supabase.storage.from("detections").getPublicUrl(fileName)
        imageUrl = publicUrl
      }

      // Insert detection
      const { error: insertError } = await supabase.from("detections").insert({
        animal_type: animalType,
        confidence: Number.parseFloat(confidence),
        latitude: Number.parseFloat(latitude),
        longitude: Number.parseFloat(longitude),
        image_url: imageUrl,
        notes: notes || null,
        detected_by: user?.id,
        detected_at: new Date().toISOString(),
      })

      if (insertError) throw insertError

      toast({
        title: "Success",
        description: "Detection reported successfully",
      })

      // Reset form
      setAnimalType("tiger")
      setConfidence("90")
      setNotes("")
      setImageFile(null)
      setLatitude("")
      setLongitude("")
    } catch (error) {
      console.error("[v0] Detection submission error:", error)
      toast({
        title: "Error",
        description: "Failed to submit detection. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("reportDetection")}</CardTitle>
        <CardDescription>
          {language === "en" ? "Report a new wildlife detection" : "नवीन वन्यजीव शोध नोंदवा"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="animal-type">{language === "en" ? "Animal Type" : "प्राण्याचा प्रकार"}</Label>
            <Select value={animalType} onValueChange={(value) => setAnimalType(value as AnimalType)}>
              <SelectTrigger id="animal-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tiger">{t("tiger")}</SelectItem>
                <SelectItem value="leopard">{t("leopard")}</SelectItem>
                <SelectItem value="sloth_bear">{t("sloth_bear")}</SelectItem>
                <SelectItem value="wild_boar">{t("wild_boar")}</SelectItem>
                <SelectItem value="elephant">{t("elephant")}</SelectItem>
                <SelectItem value="other">{t("other")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confidence">{language === "en" ? "Confidence (%)" : "आत्मविश्वास (%)"}</Label>
            <Input
              id="confidence"
              type="number"
              min="0"
              max="100"
              value={confidence}
              onChange={(e) => setConfidence(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitude">{language === "en" ? "Latitude" : "अक्षांश"}</Label>
              <Input
                id="latitude"
                type="number"
                step="any"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">{language === "en" ? "Longitude" : "रेखांश"}</Label>
              <Input
                id="longitude"
                type="number"
                step="any"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                required
              />
            </div>
          </div>

          <Button type="button" variant="outline" onClick={handleGetLocation} className="w-full bg-transparent">
            <MapPin className="h-4 w-4 mr-2" />
            {language === "en" ? "Use Current Location" : "वर्तमान स्थान वापरा"}
          </Button>

          <div className="space-y-2">
            <Label htmlFor="image">{language === "en" ? "Image (optional)" : "प्रतिमा (पर्यायी)"}</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">{language === "en" ? "Notes (optional)" : "टिपा (पर्यायी)"}</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={language === "en" ? "Additional observations..." : "अतिरिक्त निरीक्षणे..."}
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            <Upload className="h-4 w-4 mr-2" />
            {loading ? t("loading") : language === "en" ? "Submit Detection" : "शोध सबमिट करा"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
