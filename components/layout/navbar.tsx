"use client"

import { Button } from "@/components/ui/button"
import { useAuthStore, useLanguageStore } from "@/lib/store"
import { useTranslation } from "@/lib/i18n"
import { useRouter } from "next/navigation"
import { LogOut, Globe } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Navbar() {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const language = useLanguageStore((state) => state.language)
  const setLanguage = useLanguageStore((state) => state.setLanguage)
  const t = useTranslation(language)
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <nav className="border-b bg-card">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
            CT
          </div>
          <span className="font-semibold text-lg">CoExist Tadoba</span>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <div className="text-sm">
              <span className="text-muted-foreground">{t("welcome")}, </span>
              <span className="font-medium">{user.full_name}</span>
              <span className="ml-2 text-xs bg-primary/10 text-primary px-2 py-1 rounded">{user.role}</span>
            </div>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Globe className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLanguage("en")}>English {language === "en" && "✓"}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("mr")}>मराठी {language === "mr" && "✓"}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {user && (
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              {t("logout")}
            </Button>
          )}
        </div>
      </div>
    </nav>
  )
}
