"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PortfolioItem {
  image: string
  title: string
  description: string
  tags: string[]
}

const portfolioItems: PortfolioItem[] = [
  {
    image: "/images/presentation-design.png",
    title: "Presentation Design",
    description: "Professional presentation design services to make your content smart, colorful, and organized",
    tags: ["Presentation", "Design"],
  },
  {
    image: "/images/result-areas-jcares.png",
    title: "J-CARES Development Project",
    description: "Result areas infographic for World Bank J-CARES showing DLI outcomes and agricultural support",
    tags: ["Infographic", "Development"],
  },
  {
    image: "/images/malam-ali-disbursement.png",
    title: "Community Cash Transfer",
    description:
      "Documentation design for Action Against Hunger cash disbursement program - Malam Ali receiving payment",
    tags: ["Documentation", "Community"],
  },
  {
    image: "/images/fct-sapz-contact.png",
    title: "FCT SAPZ Project Brochure",
    description: "Federal Capital Territory Special Agro-Industrial Processing Zone project with contact information",
    tags: ["Brochure", "Agriculture"],
  },
  {
    image: "/images/smart-climate-title.png",
    title: "PhD Thesis Design",
    description: "Smart Climate presentation design for doctoral research, July 2023",
    tags: ["Presentation", "Academic"],
  },
  {
    image: "/images/fct-sapz-details.png",
    title: "SAPZ Implementation Details",
    description: "Comprehensive project documentation covering scope, benefits, and implementation lifespan 2023-2028",
    tags: ["Documentation", "Agriculture"],
  },
  {
    image: "/images/community-health-faq.png",
    title: "Community Health Programme FAQ",
    description: "Infographic design explaining Community Health Contribution Programme benefits and processes",
    tags: ["Infographic", "Healthcare"],
  },
  {
    image: "/images/leaflet-design.png",
    title: "Leaflet Design Services",
    description: "Professional leaflet design for marketing, events, and information dissemination",
    tags: ["Leaflet", "Marketing"],
  },
  {
    image: "/images/aah-flyer-template.png",
    title: "AAH Flyer Design",
    description: "Flyer design template for Action Against Hunger with geometric green branding elements",
    tags: ["Flyer", "NGO"],
  },
  {
    image: "/images/academic-misconduct-presentation.png",
    title: "Academic Misconduct Presentation",
    description: "Presentation design for Nasarawa State University, Keffi - Deputy Dean, Post Graduate School",
    tags: ["Presentation", "Education"],
  },
  {
    image: "/images/aasule-ideation-camp.png",
    title: "AASule Ideation Camp",
    description:
      "His Excellency Engr. Abdullahi A Sule, Executive Governor of Nasarawa State - AASule Ideation Camp 55 branding",
    tags: ["Branding", "Government"],
  },
  {
    image: "/images/ilrti-intro-benefits.png",
    title: "ILRTI Project Documentation",
    description: "Institute for Enhancing National Security presentation on key enablers and benefits by numbers",
    tags: ["Documentation", "Security"],
  },
  {
    image: "/images/circular-economy-agric.png",
    title: "Circular Economy Agriculture",
    description:
      "Agricultural Extension Service Delivery infographic showing circular economy model and sustainable practices",
    tags: ["Infographic", "Agriculture"],
  },
  {
    image: "/images/engausa-tech-hub.png",
    title: "Engausa Tech Hub Profile",
    description:
      "Engausa Global Tech Hub Ltd profile brochure - Transforming lives through inclusive skills development",
    tags: ["Brochure", "Technology"],
  },
  {
    image: "/images/single-cell-proteins.png",
    title: "Single Cell Proteins Research",
    description: "Contributions of single-cell proteins to monogastric feed supply challenges - Continental comparison",
    tags: ["Research", "Science"],
  },
  {
    image: "/images/google-business-profile.png",
    title: "Google Business Profile Guide",
    description: "Comprehensive guide on managing business profiles, attracting customers, and engaging on Google",
    tags: ["Guide", "Marketing"],
  },
  {
    image: "/images/uyk-nigeria.png",
    title: "UYK Nigeria Corporate",
    description:
      "UYK Nigeria Ltd corporate profile - Construction, Institutional Facilities, Real Estate company branding",
    tags: ["Corporate", "Construction"],
  },
]

export default function PortfolioCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const itemsPerView = 3

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(portfolioItems.length / itemsPerView))
    }, 4000)

    return () => clearInterval(interval)
  }, [isPaused])

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(portfolioItems.length / itemsPerView))
  }

  const previous = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + Math.ceil(portfolioItems.length / itemsPerView)) % Math.ceil(portfolioItems.length / itemsPerView),
    )
  }

  const startIndex = currentIndex * itemsPerView
  const visibleItems = portfolioItems.slice(startIndex, startIndex + itemsPerView)

  return (
    <div className="relative" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {visibleItems.map((item, index) => (
          <Card key={startIndex + index} className="overflow-hidden">
            <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-64 object-cover" />
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground mb-3">{item.description}</p>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-center items-center gap-4">
        <Button variant="outline" size="icon" onClick={previous} className="rounded-full bg-transparent">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="flex gap-2">
          {Array.from({ length: Math.ceil(portfolioItems.length / itemsPerView) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? "w-8 bg-primary" : "w-2 bg-primary/30"
              }`}
            />
          ))}
        </div>
        <Button variant="outline" size="icon" onClick={next} className="rounded-full bg-transparent">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
