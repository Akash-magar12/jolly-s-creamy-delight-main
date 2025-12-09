import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { products, Product } from "@/data/products";
import { ShoppingBag, Sparkles, Star, Info } from "lucide-react";

const categories = [
  { id: "all", label: "All Flavours" },
  { id: "scoops", label: "Scoops" },
  { id: "cones", label: "Cones" },
  { id: "sundaes", label: "Sundaes" },
  { id: "family-packs", label: "Family Packs" },
  { id: "seasonal", label: "Seasonal" },
];

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const badgeVariants = {
    bestseller: { bg: "bg-primary", text: "Best Seller" },
    new: { bg: "bg-secondary", text: "New" },
    limited: { bg: "bg-coral", text: "Limited" },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        variant="glass"
        className="group overflow-hidden h-full relative"
      >
        {product.badge && (
          <div className="absolute top-4 left-4 z-10">
            <Badge className={`${badgeVariants[product.badge].bg} text-primary-foreground shadow-soft`}>
              <Sparkles className="h-3 w-3 mr-1" />
              {badgeVariants[product.badge].text}
            </Badge>
          </div>
        )}
        
        <div className="relative overflow-hidden aspect-square">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
            whileHover={{ scale: 1.05 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Quick action on hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <Button variant="hero" className="w-full" size="sm">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
          </motion.div>
        </div>

        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <span className="font-display text-xl text-primary">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {product.description}
          </p>
          
          {/* Nutrition info */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {product.calories && (
              <span className="flex items-center gap-1">
                <Info className="h-3 w-3" />
                {product.calories} cal
              </span>
            )}
            {product.allergens && product.allergens.length > 0 && (
              <span className="text-muted-foreground/60">
                Contains: {product.allergens.slice(0, 2).join(", ")}
                {product.allergens.length > 2 && "..."}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Our Menu
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Delicious <span className="text-gradient">Flavours</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our handcrafted selection of premium ice creams, each made
            with love and the finest ingredients.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "glass"}
              size="sm"
              onClick={() => setActiveCategory(category.id)}
              className="transition-all duration-300"
            >
              {category.label}
            </Button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Monthly Offers CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Card variant="gradient" className="p-8 md:p-12 inline-block">
            <div className="flex items-center gap-2 justify-center mb-4">
              <Star className="h-5 w-5 text-primary fill-primary" />
              <span className="text-sm font-medium text-primary">Monthly Special</span>
              <Star className="h-5 w-5 text-primary fill-primary" />
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2">
              Buy 2 Get 1 Free!
            </h3>
            <p className="text-muted-foreground mb-6">
              Valid on all scoops and cones. Limited time offer!
            </p>
            <Button variant="hero">
              Claim Offer
            </Button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
