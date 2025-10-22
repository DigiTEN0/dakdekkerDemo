import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { X, ChevronRight, ChevronLeft, Check } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface QuoteSidebarProps {
  open: boolean;
  onClose: () => void;
}

const quoteFormSchema = z.object({
  serviceType: z.string().min(1, "Selecteer een dienst"),
  name: z.string().min(2, "Naam is verplicht"),
  email: z.string().email("Ongeldig e-mailadres"),
  phone: z.string().min(10, "Telefoonnummer is verplicht"),
  address: z.string().min(5, "Adres is verplicht"),
  message: z.string().optional(),
});

type QuoteFormData = z.infer<typeof quoteFormSchema>;

const services = [
  { value: "dakbedekking", label: "Dakbedekking" },
  { value: "dakreparatie", label: "Dakreparatie" },
  { value: "dakisolatie", label: "Dakisolatie" },
  { value: "zinkwerk", label: "Zinkwerk" },
  { value: "dakgoten", label: "Dakgoten" },
  { value: "dakonderhoud", label: "Dakonderhoud" },
];

export default function QuoteSidebar({ open, onClose }: QuoteSidebarProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      serviceType: "",
      name: "",
      email: "",
      phone: "",
      address: "",
      message: "",
    },
  });

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/quotes", {
        ...data,
        source: "sidebar_form",
      });
      toast({
        title: "Offerte aanvraag verzonden!",
        description: "We nemen binnen 24 uur contact met u op.",
      });
      form.reset();
      setStep(1);
      onClose();
    } catch (error) {
      toast({
        title: "Er ging iets mis",
        description: "Probeer het later opnieuw of bel ons direct.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    if (step === 1) {
      fieldsToValidate = ["serviceType"];
    } else if (step === 2) {
      fieldsToValidate = ["name", "email", "phone"];
    }

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setStep(step + 1);
    }
  };

  const handleClose = () => {
    form.reset();
    setStep(1);
    onClose();
  };

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={handleClose}
        data-testid="overlay-quote-sidebar"
      />
      <div className="fixed top-0 right-0 h-full w-full md:w-[480px] bg-background shadow-2xl z-50 overflow-y-auto">
        <div className="sticky top-0 bg-background border-b p-4 flex items-center justify-between z-10">
          <div className="flex-1">
            <h2 className="text-2xl font-bold">Offerte Aanvragen</h2>
            <div className="flex items-center gap-2 mt-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    s <= step ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            data-testid="button-close-sidebar"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Stap 1: Selecteer Dienst</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Welke dienst heeft u nodig?
                    </p>
                  </div>
                  <FormField
                    control={form.control}
                    name="serviceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="space-y-2"
                          >
                            {services.map((service) => (
                              <label
                                key={service.value}
                                className="flex items-center gap-3 p-4 border rounded-md cursor-pointer hover-elevate active-elevate-2"
                                data-testid={`radio-service-${service.value}`}
                              >
                                <RadioGroupItem value={service.value} />
                                <span className="font-medium">{service.label}</span>
                              </label>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Stap 2: Contactgegevens</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Hoe kunnen we u bereiken?
                    </p>
                  </div>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Naam *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Uw volledige naam"
                            data-testid="input-quote-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>E-mailadres *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="email"
                            placeholder="voorbeeld@email.nl"
                            data-testid="input-quote-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Telefoonnummer *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="06 12345678"
                            data-testid="input-quote-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Stap 3: Projectdetails</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Vertel ons meer over uw project
                    </p>
                  </div>
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Adres *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Straat, huisnummer, postcode, plaats"
                            data-testid="input-quote-address"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Aanvullende informatie (optioneel)</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Vertel ons meer over uw project, specifieke wensen, of vraag..."
                            rows={5}
                            className="resize-none"
                            data-testid="input-quote-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              <div className="flex gap-3 pt-4">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                    className="flex-1"
                    data-testid="button-quote-previous"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Vorige
                  </Button>
                )}
                {step < 3 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex-1"
                    data-testid="button-quote-next"
                  >
                    Volgende
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isSubmitting}
                    data-testid="button-quote-submit"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    {isSubmitting ? "Verzenden..." : "Verstuur Aanvraag"}
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
}
