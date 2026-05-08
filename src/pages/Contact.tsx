import { useState } from "react";
import { Mail, MessageSquare, Send, MapPin, Phone, Clock, Building2 } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const CONTACT_INFO = [
  {
    icon: Mail,
    title: "Email",
    lines: ["aibackgroundr@gmail.com"],
    link: "mailto:aibackgroundr@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+92-304-3103989", "Mon–Fri, 9 AM–6 PM PKT"],
    link: "tel:+923043103989",
  },
  {
    icon: Building2,
    title: "Registered Office",
    lines: [
      "Soon Valley Skaisar (Sodhi Zereen)",
      "Khushab, Punjab",
      "Pakistan",
    ],
    link: "https://maps.google.com/?q=Khushab+Punjab+Pakistan",
  },
  {
    icon: Clock,
    title: "Support Hours",
    lines: ["Monday–Friday: 9 AM–6 PM PKT", "Saturday: 10 AM–2 PM PKT", "Sunday: Closed"],
    link: null,
  },
  {
    icon: MessageSquare,
    title: "Response Time",
    lines: ["General enquiries: within 24 hours", "Billing & payments: within 4 hours"],
    link: null,
  },
  {
    icon: MapPin,
    title: "Tax / NTN",
    lines: ["NTN: 0000000-0", "STRN: 00-00-0000-000-00"],
    link: null,
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast({
        title: "Message sent",
        description: "Thanks for reaching out. We will reply within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <>
      <SEO
        title="Contact — AI Background Remover Support & Office"
        description="Get in touch with the AI Background Remover team. Support, sales, partnerships and press inquiries. Based in Khushab, Pakistan."
      />

      <section className="relative overflow-hidden">
        <div className="blob bg-purple-400 w-96 h-96 -top-20 -left-20" />
        <div className="blob bg-sky-400 w-96 h-96 -top-20 right-0" />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 text-center">
          <Badge variant="outline" className="mb-4">Contact</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold">
            We would love to <span className="gradient-text">hear from you</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Questions, feedback, partnerships or sales inquiries — drop us a
            note and we will reply within 24 hours.
          </p>
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid lg:grid-cols-[2fr_1fr] gap-8 mb-10">
            <Card className="p-8">
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" required placeholder="Your name" className="mt-1.5" data-testid="input-name" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required placeholder="you@example.com" className="mt-1.5" data-testid="input-email" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" required placeholder="How can we help?" className="mt-1.5" data-testid="input-subject" />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" required placeholder="Tell us a bit more..." className="mt-1.5 min-h-[160px]" data-testid="input-message" />
                </div>
                <Button type="submit" size="lg" className="gradient-bg text-white border-0" disabled={submitting} data-testid="button-submit">
                  <Send className="h-4 w-4 mr-2" />
                  {submitting ? "Sending…" : "Send message"}
                </Button>
              </form>
            </Card>

            <div className="space-y-4">
              {CONTACT_INFO.slice(0, 3).map((c) => (
                <Card key={c.title} className="p-5">
                  <div className="flex gap-3">
                    <div className="gradient-bg rounded-lg p-2 flex-shrink-0 h-fit">
                      <c.icon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{c.title}</h3>
                      {c.lines.map((line, i) =>
                        c.link && i === 0 ? (
                          <a key={i} href={c.link} className="text-xs text-primary hover:underline block mt-0.5" target={c.link.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                            {line}
                          </a>
                        ) : (
                          <p key={i} className="text-xs text-muted-foreground mt-0.5">{line}</p>
                        )
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CONTACT_INFO.slice(3).map((c) => (
              <Card key={c.title} className="p-5">
                <div className="flex gap-3">
                  <div className="gradient-bg rounded-lg p-2 flex-shrink-0 h-fit">
                    <c.icon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{c.title}</h3>
                    {c.lines.map((line, i) => (
                      <p key={i} className="text-xs text-muted-foreground mt-0.5">{line}</p>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="mt-8 p-6 border-primary/20 bg-primary/5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="gradient-bg rounded-xl p-3 flex-shrink-0">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-base mb-0.5">Visit our office</h2>
                <address className="not-italic text-sm text-muted-foreground">
                  Soon Valley Skaisar (Sodhi Zereen), Khushab, Punjab, Pakistan
                </address>
                <p className="text-xs text-muted-foreground mt-1">
                  Business hours: Monday–Friday 9 AM–6 PM, Saturday 10 AM–2 PM (PKT, UTC+5)
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Khushab+Punjab+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm">Get directions</Button>
              </a>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
