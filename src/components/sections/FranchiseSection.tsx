import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Handshake, TrendingUp, HeartHandshake, BadgeCheck, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const benefits = [
  {
    icon: TrendingUp,
    title: "Proven Business Model",
    description: "Join a brand with nearly 40 years of success",
  },
  {
    icon: HeartHandshake,
    title: "Full Support",
    description: "Training, marketing, and operational guidance",
  },
  {
    icon: BadgeCheck,
    title: "Premium Products",
    description: "Award-winning ice cream that sells itself",
  },
];

export const FranchiseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "Inquiry Submitted!",
      description: "Our franchise team will contact you soon.",
    });
    
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="franchise" className="py-24 bg-background">
      <div className="container mx-auto px-4" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-mint text-secondary-foreground text-sm font-medium mb-6">
            Partner With Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Franchise <span className="text-gradient">Opportunity</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join the Jolly's family and bring happiness to your community.
            Low investment, high returns, and a product people love.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6 mb-10">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <Card variant="glass" className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                        <benefit.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-foreground mb-1">
                          {benefit.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Investment Info */}
            <Card variant="gradient" className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Handshake className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-lg text-foreground">
                  Investment Details
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Starting Investment</p>
                  <p className="text-2xl font-display text-primary">$50K</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ROI Timeline</p>
                  <p className="text-2xl font-display text-primary">18-24 mo</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Card variant="glass" className="p-8">
              <h3 className="font-semibold text-xl text-foreground mb-6">
                Become a Partner
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="franchise-name">Full Name</Label>
                    <Input
                      id="franchise-name"
                      placeholder="John Doe"
                      required
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="franchise-phone">Phone</Label>
                    <Input
                      id="franchise-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      required
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="franchise-email">Email</Label>
                  <Input
                    id="franchise-email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="franchise-location">Preferred Location/City</Label>
                  <Input
                    id="franchise-location"
                    placeholder="e.g., Los Angeles, CA"
                    required
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="franchise-experience">Relevant Experience</Label>
                  <Textarea
                    id="franchise-experience"
                    placeholder="Tell us about your business experience and why you want to partner with Jolly's..."
                    rows={4}
                    className="rounded-xl resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Send className="h-4 w-4" />
                      </motion.div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Handshake className="h-4 w-4 mr-2" />
                      Submit Inquiry
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
