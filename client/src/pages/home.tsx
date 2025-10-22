import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type SiteConfig } from "@shared/schema";
import { Phone, Mail, MapPin, Star, ChevronDown, ChevronUp, Home as HomeIcon, Wrench, Thermometer, Settings, Droplets, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import WhatsAppButton from "@/components/whatsapp-button";
import QuoteSidebar from "@/components/quote-sidebar";
import HeroForm from "@/components/hero-form";
import heroImage from "@assets/generated_images/Dutch_house_roofing_hero_93e640b7.png";
import teamImage from "@assets/generated_images/Roofing_team_at_work_566c5d4f.png";
import detailImage from "@assets/generated_images/Roof_tiles_detail_closeup_f50e7f97.png";

const services = [
  {
    title: "Dakbedekking",
    description: "Professionele dakbedekkingsdiensten met hoogwaardige materialen voor langdurige bescherming.",
    icon: HomeIcon,
  },
  {
    title: "Dakreparatie",
    description: "Snelle en betrouwbare reparaties voor alle soorten dakschade. 24/7 spoedservice beschikbaar.",
    icon: Wrench,
  },
  {
    title: "Dakisolatie",
    description: "Energiezuinige dakisolatie voor optimaal wooncomfort en lagere energiekosten.",
    icon: Thermometer,
  },
  {
    title: "Zinkwerk",
    description: "Vakkundig zinkwerk voor waterdichte en duurzame dakafwerking.",
    icon: Settings,
  },
  {
    title: "Dakgoten",
    description: "Installatie en onderhoud van dakgoten en regenwaterafvoersystemen.",
    icon: Droplets,
  },
  {
    title: "Dakonderhoud",
    description: "Regelmatig onderhoud om de levensduur van uw dak te verlengen.",
    icon: Hammer,
  },
];

const reviews = [
  {
    name: "Jan de Vries",
    rating: 5,
    text: "Uitstekend werk geleverd! Professioneel team, netjes afgewerkt en binnen budget. Absoluut een aanrader.",
    date: "2 weken geleden",
  },
  {
    name: "Maria Jansen",
    rating: 5,
    text: "Zeer tevreden met de snelle service en het vakmanschap. Ons dak ziet er prachtig uit!",
    date: "1 maand geleden",
  },
  {
    name: "Peter Bakker",
    rating: 5,
    text: "Goede communicatie, eerlijke prijzen en kwaliteit werk. Precies waar je naar zoekt in een dakdekker.",
    date: "2 maanden geleden",
  },
];

const faqs = [
  {
    question: "Wat kost een nieuw dak?",
    answer: "De kosten voor een nieuw dak variëren afhankelijk van de grootte, materialen en complexiteit van het project. Gemiddeld liggen de kosten tussen €50-€150 per vierkante meter. Vraag een gratis offerte aan voor een nauwkeurige prijsindicatie op basis van uw specifieke situatie.",
  },
  {
    question: "Hoe lang duurt een dakproject?",
    answer: "Een standaard dakproject voor een eengezinswoning duurt gemiddeld 3-7 dagen, afhankelijk van de weersomstandigheden en de omvang van het werk. Grotere projecten of complexe renovaties kunnen 2-3 weken duren. Wij zorgen voor een gedetailleerde planning vooraf.",
  },
  {
    question: "Bieden jullie garantie op het werk?",
    answer: "Ja, wij bieden standaard 10 jaar garantie op onze dakbedekkingswerkzaamheden en 5 jaar op reparaties. Op de materialen geldt de fabrieksgarantie, vaak 15-30 jaar afhankelijk van het type dakbedekking.",
  },
  {
    question: "Wanneer moet ik mijn dak vervangen?",
    answer: "Een dak gaat gemiddeld 20-30 jaar mee, afhankelijk van het materiaal en onderhoud. Tekenen dat vervanging nodig is: lekkages, losliggende dakpannen, zichtbare beschadigingen, of hoge energiekosten door slechte isolatie. Wij bieden gratis dakinspecties aan.",
  },
  {
    question: "Werken jullie ook bij slecht weer?",
    answer: "Voor de veiligheid van ons team en de kwaliteit van het werk, werken wij niet bij regen, storm of ijzel. Wel kunnen voorbereidende werkzaamheden soms binnen worden uitgevoerd. Wij monitoren het weer nauwlettend en communiceren proactief over eventuele vertragingen.",
  },
];

export default function Home() {
  const [quoteSidebarOpen, setQuoteSidebarOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const { data: config } = useQuery<SiteConfig>({
    queryKey: ["/api/config"],
  });

  const businessName = config?.businessName || "DakPro Nederland";
  const logoUrl = config?.logoUrl;
  const phone = config?.phone || "+31 20 123 4567";
  const email = config?.email || "info@dakpro.nl";
  const whatsapp = config?.whatsappNumber || "31201234567";
  const address = config?.address || "Hoofdstraat 123, 1012 AB Amsterdam";

  return (
    <div className="min-h-screen">
      {/* Floating Quote Button - Left Middle */}
      <button
        onClick={() => setQuoteSidebarOpen(true)}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-40 bg-primary text-primary-foreground px-4 py-6 rounded-r-full shadow-lg hover-elevate active-elevate-2 flex items-center gap-2 font-semibold"
        data-testid="button-quote-floating"
      >
        <span className="text-sm">Offerte Aanvragen</span>
        <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
      </button>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton phoneNumber={whatsapp} />

      {/* Quote Sidebar */}
      <QuoteSidebar open={quoteSidebarOpen} onClose={() => setQuoteSidebarOpen(false)} />

      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {logoUrl ? (
                <img src={logoUrl} alt={businessName} className="h-10 w-auto object-contain" data-testid="img-logo" />
              ) : (
                <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">
                    {businessName.charAt(0)}
                  </span>
                </div>
              )}
              <span className="text-xl font-bold" data-testid="text-business-name">{businessName}</span>
            </div>
            <Button asChild data-testid="button-call-header">
              <a href={`tel:${phone.replace(/\s/g, "")}`}>
                <Phone className="w-4 h-4 mr-2" />
                Bel Direct
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white space-y-6">
            <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30">
              ⭐ Meer dan 500 tevreden klanten
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Professionele Dakdekker<br />Kwaliteit en Vakmanschap
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Specialist in dakbedekking, reparatie en onderhoud in heel Nederland
            </p>
            
            {/* Hero Form */}
            <div className="mt-8 max-w-2xl mx-auto">
              <HeroForm />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
              <Button
                size="lg"
                onClick={() => setQuoteSidebarOpen(true)}
                className="text-lg px-8"
                data-testid="button-quote-hero"
              >
                Gratis Offerte Aanvragen
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                data-testid="button-services-hero"
              >
                <a href="#diensten">Onze Diensten</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="diensten" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Onze Diensten</h2>
            <p className="text-lg text-muted-foreground">
              Vakkundige dakdekkersdiensten voor particulieren en bedrijven
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card
                  key={index}
                  className="p-6 hover-elevate cursor-pointer transition-all"
                  data-testid={`card-service-${index}`}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              onClick={() => setQuoteSidebarOpen(true)}
              data-testid="button-quote-services"
            >
              Vraag Een Offerte Aan
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Vakmanschap Sinds Jaar en Dag
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                Bij {businessName} combineren we jarenlange ervaring met moderne technieken voor het beste resultaat. Ons team van gecertificeerde vakspecialisten staat garant voor kwaliteit en betrouwbaarheid.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Of het nu gaat om een compleet nieuw dak, renovatie of onderhoud - wij zorgen voor een duurzame en professionele oplossing die past bij uw wensen en budget.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-background rounded-md">
                  <div className="text-3xl font-bold text-primary mb-1">500+</div>
                  <div className="text-sm text-muted-foreground">Tevreden Klanten</div>
                </div>
                <div className="text-center p-4 bg-background rounded-md">
                  <div className="text-3xl font-bold text-primary mb-1">10 Jaar</div>
                  <div className="text-sm text-muted-foreground">Garantie</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src={teamImage}
                alt="Dakdekkers aan het werk"
                className="rounded-md w-full h-64 object-cover"
              />
              <img
                src={detailImage}
                alt="Detail van dakpannen"
                className="rounded-md w-full h-64 object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Wat Klanten Zeggen</h2>
            <div className="flex items-center justify-center gap-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-lg font-semibold ml-2">5.0</span>
            </div>
            <p className="text-muted-foreground">Gebaseerd op Google Reviews</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <Card key={index} className="p-6" data-testid={`card-review-${index}`}>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{review.name}</span>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Veelgestelde Vragen
            </h2>
            <p className="text-lg text-muted-foreground">
              Antwoorden op de meest gestelde vragen over onze diensten
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="overflow-hidden"
                data-testid={`card-faq-${index}`}
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between hover-elevate active-elevate-2 text-left"
                  data-testid={`button-faq-${index}`}
                >
                  <span className="font-semibold text-lg pr-4">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Neem Contact Op</h2>
              <p className="text-lg text-muted-foreground">
                Heeft u vragen of wilt u een afspraak maken? Wij helpen u graag verder!
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-6">Contactgegevens</h3>
                <div className="space-y-4">
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 hover-elevate p-3 rounded-md active-elevate-2"
                    data-testid="link-phone"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Telefoon</div>
                      <div className="font-semibold">{phone}</div>
                    </div>
                  </a>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-3 hover-elevate p-3 rounded-md active-elevate-2"
                    data-testid="link-email"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">E-mail</div>
                      <div className="font-semibold">{email}</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 p-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Adres</div>
                      <div className="font-semibold">{address}</div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-bold mb-6">Openingstijden</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Maandag - Vrijdag</span>
                    <span className="font-semibold">08:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Zaterdag</span>
                    <span className="font-semibold">09:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Zondag</span>
                    <span className="font-semibold">Gesloten</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-primary/5 rounded-md">
                  <p className="text-sm text-muted-foreground">
                    🚨 <span className="font-semibold text-foreground">24/7 Spoedservice</span> beschikbaar voor noodgevallen
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">{businessName}</h3>
              <p className="text-primary-foreground/80 text-sm">
                Uw specialist voor professionele dakdekkersdiensten in heel Nederland. Kwaliteit en betrouwbaarheid gegarandeerd.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Diensten</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>Dakbedekking</li>
                <li>Dakreparatie</li>
                <li>Dakisolatie</li>
                <li>Zinkwerk</li>
                <li>Dakgoten</li>
                <li>Dakonderhoud</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>{phone}</li>
                <li>{email}</li>
                <li>{address}</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
            <p>&copy; {new Date().getFullYear()} {businessName}. Alle rechten voorbehouden.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
