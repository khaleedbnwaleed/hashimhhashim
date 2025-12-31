import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, Globe, Linkedin, Facebook, Instagram, Users, Briefcase, ArrowRight } from "lucide-react"
import ClientsCarousel from "@/components/clients-carousel"
import PortfolioCarousel from "@/components/portfolio-carousel"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-foreground hover:text-primary transition-colors"
            >
              Hashim Infographics
            </Link>
            <div className="hidden md:flex items-center gap-10">
              <Link
                href="#about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link
                href="#services"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Services
              </Link>
              <Link
                href="#portfolio"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Portfolio
              </Link>
              <Link
                href="#clients"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Clients
              </Link>
              <Button size="sm" asChild className="ml-2">
                <Link href="#contact">Contact</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 lg:pt-40 lg:pb-32 px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-6">
              <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
                19+ Years of Excellence
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-balance leading-[1.1] tracking-tight">
              Hashim H Hashim
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground mb-6 leading-relaxed">
              Communication, Data Visualization, and Infographics Design Expert
            </p>
            <p className="text-base lg:text-lg text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
              Transforming complex data into compelling visual narratives that drive understanding and action. Trusted
              by 100+ organizations worldwide.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="h-12 px-8 text-base" asChild>
                <Link href="#contact">
                  Get In Touch
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-transparent" asChild>
                <Link href="#portfolio">View Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 lg:py-32 px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase mb-3 block">
              About Me
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-balance">Crafting Visual Excellence</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-muted via-muted/50 to-background shadow-2xl">
                  <img
                    src="/images/image.png"
                    alt="Hashim H. Hashim - Professional Graphic Designer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -z-10 -top-6 -right-6 w-48 h-48 bg-accent/10 rounded-full blur-3xl"></div>
                <div className="absolute -z-10 -bottom-6 -left-6 w-56 h-56 bg-primary/10 rounded-full blur-3xl"></div>
              </div>
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold mb-3">Hashim H Hashim</h3>
                <p className="text-lg text-accent font-medium mb-8">Graphic Designer & Data Visualization Specialist</p>
                <div className="space-y-4 text-base lg:text-lg text-muted-foreground leading-relaxed">
                  <p>
                    My name is Hashim, and I am a communication, data visualization, storytelling and infographics
                    design expert. We help people upscale their product standard through innovative design and
                    Infographics.
                  </p>
                  <p>
                    I love everything about your words of speech, it was highly constructive and innovative, it has done
                    justice to innovation, and I love that. I notice a thing with your presentation, that may want you
                    and I to work together.
                  </p>
                  <p>
                    Your presentation lack corporate balance and poor content design. I am pretty much sure you designed
                    it yourself. Putting too much text on presentation slides discourage retention. Allow me to redesign
                    your next or present presentation to a better outlook.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-8">
                <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <Briefcase className="w-10 h-10 mb-4 text-primary" />
                    <div className="text-4xl lg:text-5xl font-bold mb-2">19+</div>
                    <div className="text-sm text-muted-foreground font-medium">Years Experience</div>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <Users className="w-10 h-10 mb-4 text-accent" />
                    <div className="text-4xl lg:text-5xl font-bold mb-2">100+</div>
                    <div className="text-sm text-muted-foreground font-medium">Organizations</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="mt-24">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img src="/images/goal-approach-believe.png" alt="Our Goal, Approach, and Beliefs" className="w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 lg:py-32 px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase mb-3 block">
              What We Do
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive design solutions tailored to your communication needs
            </p>
          </div>

          <div className="mb-20">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img src="/images/our-services.png" alt="Our Services Overview" className="w-full" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Infographics Design</h3>
                <p className="text-muted-foreground">
                  Infographics have a positive impact on effective growth. They summarize, beautify, and organize your
                  work to communicate complex information clearly.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Data Visualization</h3>
                <p className="text-muted-foreground">
                  Our Data Design service unlocks the power of your data by transforming it into meaningful and visually
                  captivating representations. We specialize in creating dynamic and interactive data visualizations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Branding & Animation</h3>
                <p className="text-muted-foreground">
                  Elevate your brand with captivating design and animated storytelling. Transforming ideas into
                  unforgettable experiences.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Digital Campaigns & Documentary</h3>
                <p className="text-muted-foreground">
                  Elevate your brand with compelling Digital Campaigns and engaging Documentary Productions for
                  impactful storytelling.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Fact Sheets Design</h3>
                <p className="text-muted-foreground">
                  I can help you transform information/analysis into actionable insights for strategic decision-making.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Communication Strategy</h3>
                <p className="text-muted-foreground">
                  We provide well-supporting Communication Strategy designs that empower organizations to effectively
                  convey their messages and connect with target audiences.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Idea Dispensing</h3>
                <p className="text-muted-foreground">
                  Did you ever think of an idea and don&apos;t have a strategy in place to help you achieve it? I can
                  help you conceptualize it.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Digital Advocacy</h3>
                <p className="text-muted-foreground">
                  With us, you can change policy directions, advocate for good, populate your message online to make
                  sure they are communicated to the right person/stakeholders.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">Presentation Design</h3>
                <p className="text-muted-foreground">
                  You can always champion facilitations with us. I can make your presentation look smart, colorful, and
                  organized.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 lg:py-32 px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase mb-3 block">
              Portfolio
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Featured Work</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Showcasing impactful projects across development, agriculture, healthcare, and communications sectors
            </p>
          </div>

          <PortfolioCarousel />
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="py-24 lg:py-32 px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase mb-3 block">
              Trusted By
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Our Clients</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Trusted by over 100 organizations including international NGOs, government agencies, universities, and
              private sector companies
            </p>
          </div>

          <ClientsCarousel />

          <div className="mt-16 text-center">
            <p className="text-sm text-muted-foreground mb-6 font-medium">Notable clients include:</p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                UNICEF
              </span>
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                World Bank
              </span>
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                Action Against Hunger
              </span>
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                DAI
              </span>
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                FCTA
              </span>
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                Bayero University
              </span>
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                UNDP
              </span>
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                UNICEF Nigeria
              </span>
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                N-Power
              </span>
              <span className="bg-card px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
                Invest Jigawa
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Download Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Download Full Portfolio</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Get a comprehensive overview of our work, case studies, and design expertise in a beautifully formatted
              PDF document.
            </p>
          </div>

          <Card className="overflow-hidden border-none shadow-2xl">
            <CardContent className="p-10 lg:p-12">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
                <div className="text-left flex-1 space-y-6">
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold mb-3">Complete Portfolio PDF</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Includes 100+ projects, client testimonials, detailed case studies, and our complete service
                      offerings
                    </p>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                      High-resolution project images
                    </li>
                    <li className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                      Detailed project descriptions
                    </li>
                    <li className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                      Client success stories
                    </li>
                    <li className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                      19+ years of expertise showcased
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col items-center gap-6 lg:min-w-[240px]">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-primary mb-3">PDF</div>
                    <div className="text-sm text-muted-foreground font-medium">Digital Format</div>
                  </div>
                  <Button size="lg" className="w-full h-12 text-base" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Download Portfolio
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                  <p className="text-xs text-muted-foreground">Size: ~15 MB</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-sm text-muted-foreground text-center mt-8">
            For a customized portfolio or specific project inquiries, please{" "}
            <Link href="#contact" className="text-primary hover:underline font-medium">
              contact us
            </Link>
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 lg:py-32 px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase mb-3 block">
              Contact
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Get In Touch</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Let's work together to bring your ideas to life through compelling visual design
            </p>
          </div>

          <Card className="border-none shadow-2xl">
            <CardContent className="p-10 lg:p-12">
              <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold mb-2">Email</div>
                    <a
                      href="mailto:gadgetaries@gmail.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      gadgetaries@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold mb-2">Phone</div>
                    <a href="tel:08030631956" className="text-muted-foreground hover:text-primary transition-colors">
                      0803 063 1956
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold mb-2">Website</div>
                    <a
                      href="http://hashimhhashim.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      hashimhhashim.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Linkedin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold mb-2">LinkedIn</div>
                    <a
                      href="https://www.linkedin.com/in/hashim-h-hashim"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      linkedin.com/in/hashim-h-hashim
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-10 border-t border-border">
                <div className="text-center mb-8">
                  <p className="font-semibold text-lg mb-2">Quick Connect</p>
                  <p className="text-sm text-muted-foreground">Scan to connect instantly</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                  <div className="flex flex-col items-center">
                    <a href="https://linko.page/3450gpapa" target="_blank" rel="noopener noreferrer" className="group">
                      <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 mb-3">
                        <img
                          src="/images/business-card-qr.png"
                          alt="e-Business Card QR Code"
                          className="w-40 h-40 object-contain"
                        />
                      </div>
                      <p className="text-sm font-medium text-center group-hover:text-primary transition-colors">
                        e-Business Card
                      </p>
                    </a>
                  </div>

                  <div className="flex flex-col items-center">
                    <a
                      href="https://linko.page/rt5rw7703b3r"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 mb-3">
                        <img src="/images/vcard-qr.png" alt="vCard QR Code" className="w-40 h-40 object-contain" />
                      </div>
                      <p className="text-sm font-medium text-center group-hover:text-primary transition-colors">
                        Save Contact
                      </p>
                    </a>
                  </div>

                  <div className="flex flex-col items-center">
                    <a href="https://wa.me/2348030631956" target="_blank" rel="noopener noreferrer" className="group">
                      <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 mb-3">
                        <img
                          src="/images/whatsapp-qr.png"
                          alt="WhatsApp QR Code"
                          className="w-40 h-40 object-contain"
                        />
                      </div>
                      <p className="text-sm font-medium text-center group-hover:text-primary transition-colors">
                        WhatsApp Chat
                      </p>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-10 border-t border-border">
                <div className="text-center">
                  <p className="font-semibold mb-6">Connect on Social Media</p>
                  <div className="flex justify-center gap-4">
                    <a
                      href="https://www.linkedin.com/in/hashim-h-hashim"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center shadow-sm hover:shadow-md"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="https://www.facebook.com/qpapa00"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center shadow-sm hover:shadow-md"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href="https://www.instagram.com/dr_hashim_hashim/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center shadow-sm hover:shadow-md"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-8 border-t border-border bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-lg font-semibold mb-4">Hashim Infographics</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Professional infographics and data visualization services for organizations worldwide.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-muted-foreground">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="#about" className="text-sm hover:text-primary transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="text-sm hover:text-primary transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="#portfolio" className="text-sm hover:text-primary transition-colors">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="text-sm hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-muted-foreground">
                Contact Info
              </h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>gadgetaries@gmail.com</li>
                <li>0803 063 1956</li>
                <li>hashimhhashim.com</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Hashim Infographics. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
