import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { instagramPosts } from "@/data/products";
import { Heart, Instagram } from "lucide-react";

export const InstagramSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Instagram className="h-6 w-6 text-primary" />
            <span className="font-medium text-foreground">@jollysicecream</span>
          </div>
          <h3 className="font-display text-2xl md:text-3xl text-foreground">
            Follow Our Sweet Journey
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={post.id}
              href="#"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative aspect-square rounded-2xl overflow-hidden group"
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={post.image}
                alt="Instagram post"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className="h-5 w-5 fill-current" />
                  <span className="font-medium">{post.likes.toLocaleString()}</span>
                </motion.div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
