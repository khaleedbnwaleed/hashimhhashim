"use client"
import { Card, CardContent } from "@/components/ui/card"

export default function ClientsCarousel() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <Card className="overflow-hidden">
        <CardContent className="p-8">
          <img
            src="/images/client-logos.png"
            alt="Our Trusted Clients - Including UNICEF, World Bank, UNDP, Action Against Hunger, DAI, and many more"
            className="w-full h-auto object-contain"
          />
        </CardContent>
      </Card>
    </div>
  )
}
