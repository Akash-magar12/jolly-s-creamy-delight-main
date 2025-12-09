import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Leaf, Sparkles, Heart, Snowflake, Shield, Award } from "lucide-react";
import { factoryFeatures } from "@/data/products";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  leaf: Leaf,
  sparkles: Sparkles,
  heart: Heart,
  snowflake: Snowflake,
};

const processSteps = [
  {
    step: 1,
    title: "Source",
    description: "Fresh ingredients from local farms",
    icon: Leaf,
    color: "bg-mint",
  },
  {
    step: 2,
    title: "Blend",
    description: "Expert artisans craft perfect mixtures",
    icon: Heart,
    color: "bg-strawberry",
  },
  {
    step: 3,
    title: "Freeze",
    description: "Flash-freezing locks in freshness",
    icon: Snowflake,
    color: "bg-blueberry",
  },
  {
    step: 4,
    title: "Quality",
    description: "Rigorous testing before delivery",
    icon: Shield,
    color: "bg-vanilla",
  },
];

export const FactorySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="factory" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
            Behind the Scenes
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Our <span className="text-gradient">Factory</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Where the magic happens. Take a peek into our state-of-the-art
            facility where we craft every delicious scoop.
          </p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="relative"
              >
                <Card variant="glass" className="p-6 text-center h-full">
                  <motion.div
                    className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <step.icon className="h-8 w-8 text-foreground" />
                  </motion.div>
                  <span className="text-4xl font-display text-primary/30 absolute top-4 right-4">
                    {step.step}
                  </span>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </Card>
                {/* Connector line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 md:-right-6 w-4 md:w-12 h-0.5 bg-border" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {factoryFeatures.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Sparkles;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                <Card variant="gradient" className="p-6 h-full group">
                  <motion.div
                    className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Icon className="h-7 w-7 text-primary" />
                  </motion.div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-6 flex-wrap justify-center">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card shadow-soft">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-foreground">ISO 22000</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card shadow-soft">
              <Award className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-foreground">HACCP Certified</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card shadow-soft">
              <Leaf className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-foreground">Organic Options</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
