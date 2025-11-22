"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useDetections } from "@/lib/hooks/use-detections"
import { useLanguageStore } from "@/lib/store"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export function DetectionChart() {
  const { detections } = useDetections(100)
  const language = useLanguageStore((state) => state.language)

  // Count detections by animal type
  const animalCounts = detections.reduce(
    (acc, detection) => {
      acc[detection.animal_type] = (acc[detection.animal_type] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const chartData = Object.entries(animalCounts).map(([animal, count]) => ({
    animal: animal.replace("_", " "),
    count,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>{language === "en" ? "Detections by Animal Type" : "प्राण्याच्या प्रकारानुसार शोध"}</CardTitle>
        <CardDescription>
          {language === "en" ? "Distribution of wildlife sightings" : "वन्यजीव दृश्यांचे वितरण"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            count: {
              label: language === "en" ? "Detections" : "शोध",
              color: "hsl(var(--primary))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="animal" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
