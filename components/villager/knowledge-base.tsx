"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useLanguageStore } from "@/lib/store"

export function KnowledgeBase() {
  const language = useLanguageStore((state) => state.language)

  const knowledgeItems =
    language === "en"
      ? [
          {
            title: "Tiger Safety",
            content:
              "If you encounter a tiger: Do not run. Stand still and face the tiger. Make yourself appear larger by raising your arms. Back away slowly while maintaining eye contact. Never turn your back on a tiger.",
          },
          {
            title: "Leopard Safety",
            content:
              "Leopards are nocturnal and elusive. Avoid walking alone at night. Keep livestock secure. If you see a leopard, make loud noises and throw stones to scare it away. Do not approach or corner it.",
          },
          {
            title: "Sloth Bear Safety",
            content:
              "Sloth bears have poor eyesight but excellent hearing. Make noise while walking to avoid surprising them. If you encounter a bear, do not run. Lie flat on the ground and protect your head and neck.",
          },
          {
            title: "Elephant Safety",
            content:
              "Elephants are generally peaceful but can be dangerous if provoked. Keep a safe distance (at least 50 meters). Never get between a mother and her calf. If an elephant charges, run in a zigzag pattern.",
          },
          {
            title: "General Wildlife Safety",
            content:
              "Travel in groups when possible. Avoid forest areas during dawn and dusk. Keep children and pets close. Report all wildlife sightings immediately. Never feed or approach wild animals.",
          },
        ]
      : [
          {
            title: "वाघ सुरक्षा",
            content:
              "जर तुम्हाला वाघ दिसला तर: धावू नका. स्थिर उभे राहा आणि वाघाकडे तोंड करा. हात वर करून स्वतःला मोठे दाखवा. डोळा मिळवत हळूहळू मागे जा. वाघाकडे कधीही पाठ फिरवू नका.",
          },
          {
            title: "बिबट्या सुरक्षा",
            content:
              "बिबट्या रात्रीचे प्राणी आहेत. रात्री एकटे फिरू नका. पशुधन सुरक्षित ठेवा. बिबट्या दिसल्यास मोठा आवाज करा आणि दगड फेकून घालवा. जवळ जाऊ नका किंवा कोपऱ्यात अडकवू नका.",
          },
          {
            title: "अस्वल सुरक्षा",
            content:
              "अस्वलांची दृष्टी कमकुवत असते पण ऐकणे उत्तम असते. चालताना आवाज करा. अस्वल दिसल्यास धावू नका. जमिनीवर सपाट झोपा आणि डोके व मान संरक्षित करा.",
          },
          {
            title: "हत्ती सुरक्षा",
            content:
              "हत्ती सामान्यतः शांत असतात पण चिथावल्यास धोकादायक असू शकतात. सुरक्षित अंतर (किमान ५० मीटर) ठेवा. आई आणि पिल्लू यांच्यामध्ये कधीही जाऊ नका. हत्ती धावत आला तर झिगझॅग पद्धतीने धावा.",
          },
          {
            title: "सामान्य वन्यजीव सुरक्षा",
            content:
              "शक्य असल्यास गटात प्रवास करा. पहाट आणि संध्याकाळी जंगलातील भाग टाळा. मुले आणि पाळीव प्राणी जवळ ठेवा. सर्व वन्यजीव दृश्ये त्वरित नोंदवा. कधीही वन्य प्राण्यांना अन्न देऊ नका किंवा जवळ जाऊ नका.",
          },
        ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>{language === "en" ? "Wildlife Safety Guide" : "वन्यजीव सुरक्षा मार्गदर्शक"}</CardTitle>
        <CardDescription>
          {language === "en"
            ? "Essential information for staying safe around wildlife"
            : "वन्यजीवांच्या आसपास सुरक्षित राहण्यासाठी आवश्यक माहिती"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {knowledgeItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{item.title}</AccordionTrigger>
              <AccordionContent>{item.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
