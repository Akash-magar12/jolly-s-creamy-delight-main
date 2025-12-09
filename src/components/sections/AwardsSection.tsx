import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Shield, Star, Trophy } from "lucide-react";
import { awards } from "@/data/products";

const awardIcons = [Trophy, Award, Star, Shield];

export const AwardsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h3 className="font-display text-2xl md:text-3xl text-foreground">
            Awards & Certifications
          </h3>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          {awards.map((award, index) => {
            const Icon = awardIcons[index % awardIcons.length];
            return (
              <motion.div
                key={award.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-card shadow-soft"
                whileHover={{ scale: 1.05 }}
              >
                <Icon className="h-6 w-6 text-primary" />
                <div className="text-left">
                  <p className="font-semibold text-foreground text-sm">
                    {award.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {award.organization}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
