"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { Navbar } from "@/components/layout/navbar"
import { AnalyticsCards } from "@/components/admin/analytics-cards"
import { DetectionChart } from "@/components/admin/detection-chart"
import { UserManagement } from "@/components/admin/user-management"
import { RecentActivity } from "@/components/admin/recent-activity"
import { SOSMonitor } from "@/components/guard/sos-monitor"
import { useLanguageStore } from "@/lib/store"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminDashboard() {
  const language = useLanguageStore((state) => state.language)

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">{language === "en" ? "Admin Dashboard" : "प्रशासक डॅशबोर्ड"}</h1>
            <p className="text-muted-foreground">
              {language === "en" ? "System overview and management" : "प्रणाली विहंगावलोकन आणि व्यवस्थापन"}
            </p>
          </div>

          <div className="space-y-6">
            <AnalyticsCards />

            <div className="grid gap-6 lg:grid-cols-2">
              <DetectionChart />
              <RecentActivity />
            </div>

            <Tabs defaultValue="sos" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="sos">{language === "en" ? "SOS Alerts" : "एसओएस सूचना"}</TabsTrigger>
                <TabsTrigger value="users">{language === "en" ? "Users" : "वापरकर्ते"}</TabsTrigger>
              </TabsList>

              <TabsContent value="sos" className="mt-6">
                <SOSMonitor />
              </TabsContent>

              <TabsContent value="users" className="mt-6">
                <UserManagement />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
