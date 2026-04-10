import { useState } from "react";
import { motion } from "framer-motion";
import { Crosshair, Menu, X } from "lucide-react";

const navItems = ["Home", "Leaderboard", "Achievements", "Stats", "Play Now"];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-md"
    >
      <div className="container flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <Crosshair className="h-6 w-6 text-primary" />
          <span className="font-display text-lg font-bold tracking-widest neon-text">
            STICKWAR
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className={`px-4 py-2 font-mono text-sm tracking-wider transition-colors ${
                item === "Play Now"
                  ? "bg-primary text-primary-foreground font-bold hover:bg-primary/90"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {item === "Play Now" ? `[ ${item} ]` : item}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-muted-foreground hover:text-primary"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden border-t border-border bg-background"
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              onClick={() => setMobileOpen(false)}
              className="block px-6 py-3 font-mono text-sm tracking-wider text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
