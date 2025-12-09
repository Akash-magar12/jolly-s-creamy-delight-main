import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FloatingElements = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showCookie, setShowCookie] = useState(true);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    
    const cookieAccepted = localStorage.getItem("cookiesAccepted");
    if (cookieAccepted) setShowCookie(false);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  
  const acceptCookies = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setShowCookie(false);
  };

  return (
    <>
      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-glow flex items-center justify-center hover:scale-110 transition-transform"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/15550000000"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-elevated flex items-center justify-center hover:scale-110 transition-transform"
        whileHover={{ scale: 1.1 }}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>

      {/* Cookie Consent */}
      <AnimatePresence>
        {showCookie && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4"
          >
            <div className="container mx-auto">
              <div className="glass rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-elevated">
                <p className="text-sm text-foreground text-center md:text-left">
                  🍪 We use cookies to make your experience sweeter! By continuing, you agree to our cookie policy.
                </p>
                <div className="flex gap-3">
                  <Button variant="ghost" size="sm" onClick={() => setShowCookie(false)}>
                    Decline
                  </Button>
                  <Button variant="default" size="sm" onClick={acceptCookies}>
                    Accept Cookies
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
