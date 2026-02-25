import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send, Loader2, CheckCircle2, Sparkles } from "lucide-react";
import { trackFormEvent, trackFunnelStep } from "@/lib/analytics";

export default function ContactSection() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [dsgvo, setDsgvo] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    phone: "",
    usage: "",
    message: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFocus = (field: string) => {
    trackFormEvent("field_focus", field);
    if (!formData.name && !formData.email) trackFormEvent("form_start");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dsgvo) {
      toast({ title: "Bitte bestätige die Datenschutzerklärung.", variant: "destructive" });
      return;
    }
    if (!formData.name || !formData.email || !formData.phone) {
      toast({ title: "Bitte fülle alle Pflichtfelder aus.", variant: "destructive" });
      return;
    }
    setLoading(true);
    trackFunnelStep("form_submit");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
      trackFormEvent("form_complete");
    } catch {
      toast({ title: "Fehler beim Senden.", description: "Bitte versuche es erneut.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-muted/30 relative overflow-hidden" id="kontakt" data-section="kontakt" data-testid="section-kontakt">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px]" />

      <div className="max-w-[700px] mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4"
            initial={{ scale: 0, rotateY: -180 }}
            whileInView={{ scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <Sparkles className="h-7 w-7 text-primary" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Kostenlose Erstberatung sichern</h2>
          <p className="text-muted-foreground text-lg">
            Erzähl uns von deinem Business. Wir melden uns innerhalb von 24 Stunden.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            className="p-10 rounded-2xl bg-card border border-card-border text-center depth-shadow-lg"
            initial={{ opacity: 0, scale: 0.85, rotateX: 15 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ type: "spring", damping: 18, stiffness: 200 }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            >
              <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
            </motion.div>
            <h3 className="text-2xl font-bold mb-2">Vielen Dank!</h3>
            <p className="text-muted-foreground">Wir melden uns zeitnah bei dir.</p>
          </motion.div>
        ) : (
          <motion.div
            className="card-3d"
            initial={{ opacity: 0, y: 40, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-7 md:p-8 rounded-2xl bg-card border border-card-border depth-shadow-lg"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    placeholder="Dein Name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onFocus={() => handleFocus("name")}
                    required
                    className="rounded-xl"
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-Mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="dein@email.de"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onFocus={() => handleFocus("email")}
                    required
                    className="rounded-xl"
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company">Unternehmen</Label>
                  <Input
                    id="company"
                    placeholder="Firmenname"
                    value={formData.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    onFocus={() => handleFocus("company")}
                    className="rounded-xl"
                    data-testid="input-company"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    placeholder="https://..."
                    value={formData.website}
                    onChange={(e) => handleChange("website", e.target.value)}
                    onFocus={() => handleFocus("website")}
                    className="rounded-xl"
                    data-testid="input-website"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon *</Label>
                  <Input
                    id="phone"
                    placeholder="+49 ..."
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    onFocus={() => handleFocus("phone")}
                    required
                    className="rounded-xl"
                    data-testid="input-phone"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="usage">Geplante Nutzung</Label>
                  <Select value={formData.usage} onValueChange={(val) => handleChange("usage", val)}>
                    <SelectTrigger className="rounded-xl" data-testid="select-usage">
                      <SelectValue placeholder="Auswählen..." />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="meta-ads">Meta Ads</SelectItem>
                      <SelectItem value="google-ads">Google Ads</SelectItem>
                      <SelectItem value="website-landingpage">Website / Landingpage</SelectItem>
                      <SelectItem value="full-service">Full Service</SelectItem>
                      <SelectItem value="beratung">Beratung</SelectItem>
                      <SelectItem value="sonstiges">Sonstiges</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Nachricht</Label>
                <Textarea
                  id="message"
                  placeholder="Erzähl uns kurz von deinem Business und deinen Zielen..."
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  onFocus={() => handleFocus("message")}
                  className="min-h-[100px] rounded-xl"
                  data-testid="textarea-message"
                />
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="dsgvo"
                  checked={dsgvo}
                  onCheckedChange={(checked) => setDsgvo(!!checked)}
                  data-testid="checkbox-dsgvo"
                />
                <Label htmlFor="dsgvo" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                  Ich stimme der Verarbeitung meiner Daten gemäß der{" "}
                  <a href="/datenschutz" className="underline text-primary" target="_blank">Datenschutzerklärung</a> zu.
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full rounded-xl depth-shadow-lg animate-glow-pulse hover:scale-[1.02] transition-transform duration-300"
                size="lg"
                disabled={loading}
                data-testid="button-submit-contact"
              >
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                {loading ? "Wird gesendet..." : "Beratungsgespräch anfragen"}
              </Button>
            </form>
          </motion.div>
        )}
      </div>
    </section>
  );
}
