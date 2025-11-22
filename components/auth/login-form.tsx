"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuthStore, useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const setUser = useAuthStore((state) => state.setUser)
  const language = useLanguageStore((state) => state.language)
  const t = useTranslation(language)

  const supabase = getSupabaseBrowserClient()

  const handleLogin = async (email: string, password: string) => {
    setError("")
    setLoading(true)
    try {
      // TODO: Replace with Supabase Auth for production
      const { data, error: queryError } = await supabase
        .from("user_profiles")
        .select("*")
        .eq("email", email)
        .eq("password", password)
        .single()

      if (queryError || !data) {
        setError("Invalid email or password")
        setLoading(false)
        return
      }

      setUser(data)

      // Redirect based on role
      switch (data.role) {
        case "admin":
          router.push("/admin")
          break
        case "guard":
          router.push("/guard")
          break
        case "villager":
        default:
          router.push("/villager")
          break
      }
    } catch (err) {
      console.error("[v0] Login error:", err)
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await handleLogin(email, password)
  }

  const handleDemoLogin = async (role: "admin" | "guard" | "villager") => {
    const demoAccounts = {
      admin: { email: "admin@coexist.com", password: "admin123" },
      guard: { email: "guard@coexist.com", password: "guard123" },
      villager: { email: "villager@coexist.com", password: "villager123" },
    }

    const { email, password } = demoAccounts[role]
    await handleLogin(email, password)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">{t("login")}</CardTitle>
        <CardDescription>Enter your credentials to access CoExist Tadoba</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">{t("email")}</Label>
            <Input
              id="email"
              type="email"
              placeholder="user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t("password")}</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? t("loading") : t("signIn")}
          </Button>
        </form>

        {/* DEMO LOGIN BUTTONS */}
        <div className="mt-6 space-y-2">
          <p className="font-semibold text-sm text-muted-foreground">Demo Accounts:</p>
          <div className="grid grid-cols-3 gap-2">
            <Button
              type="button"
              variant="secondary"
              disabled={loading}
              onClick={() => handleDemoLogin("admin")}
            >
              Admin
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={loading}
              onClick={() => handleDemoLogin("guard")}
            >
              Guard
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={loading}
              onClick={() => handleDemoLogin("villager")}
            >
              Villager
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
