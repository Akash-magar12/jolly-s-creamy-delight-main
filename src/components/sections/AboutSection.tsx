import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Leaf, Award, Clock } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Made with real fruits and premium natural ingredients",
  },
  {
    icon: Heart,
    title: "Handcrafted",
    description: "Every batch is lovingly made by our expert artisans",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for excellence in taste and quality",
  },
  {
    icon: Clock,
    title: "Since 1985",
    description: "Nearly 40 years of creating sweet memories",
  },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              A Legacy of <span className="text-gradient">Sweetness</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              What started as a small family shop in 1985 has blossomed into a
              beloved ice cream destination. Our founder, Martha Jolly, believed
              that the best ice cream comes from the simplest philosophy: use only
              the freshest ingredients and make every scoop with love.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Today, we continue her legacy, sourcing premium ingredients from
              local farms and crafting each flavor by hand. From our classic
              vanilla to our seasonal specials, every taste is a celebration of
              quality and tradition.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-card shadow-soft"
                >
                  <div className="p-2 rounded-xl bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Main Image */}
              <div className="absolute inset-4 rounded-[3rem] overflow-hidden shadow-elevated">
                <img
                  src="https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600"
                  alt="Ice cream shop interior"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full bg-strawberry/20 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-40 h-40 rounded-full bg-mint/20 blur-2xl" />
              {/* Stats card */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 shadow-card"
              >
                <div className="text-center">
                  <span className="font-display text-3xl text-primary">50+</span>
                  <p className="text-sm text-muted-foreground">Flavours</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -top-6 -left-6 glass rounded-2xl p-4 shadow-card"
              >
                <div className="text-center">
                  <span className="font-display text-3xl text-primary">1M+</span>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
