import { motion } from "framer-motion";
import { Play, ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-stickman.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute inset-0 scan-line pointer-events-none" />
      
      {/* Scanning line animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-scan" />
      </div>

      <div className="container relative z-10 flex flex-col lg:flex-row items-center gap-8 pt-20">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 text-center lg:text-left"
        >
          <div className="inline-block px-3 py-1 mb-6 border border-primary/30 bg-primary/5 font-mono text-xs tracking-[0.3em] text-primary animate-flicker">
            // SEASON 4 LIVE NOW
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-6">
            <span className="text-foreground">STICK</span>
            <span className="neon-text">WAR</span>
            <br />
            <span className="text-muted-foreground text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[0.2em]">
              FIRST PERSON
            </span>
          </h1>
          <p className="text-muted-foreground font-body text-lg max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
            Enter the arena. Dominate the battlefield. Rise through the ranks in the ultimate stickman FPS experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.a
              href="#play-now"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-display text-sm font-bold tracking-widest hover:shadow-[var(--neon-glow-strong)] transition-shadow"
            >
              <Play className="h-4 w-4" />
              PLAY NOW
            </motion.a>
            <motion.a
              href="#leaderboard"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-primary/30 text-primary font-display text-sm font-bold tracking-widest hover:bg-primary/5 transition-colors"
            >
              LEADERBOARD
            </motion.a>
          </div>

          {/* Live stats */}
          <div className="flex gap-8 mt-12 justify-center lg:justify-start">
            {[
              { value: "24,891", label: "ONLINE" },
              { value: "1.2M", label: "MATCHES" },
              { value: "890K", label: "PLAYERS" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-bold neon-text">{stat.value}</div>
                <div className="font-mono text-xs text-muted-foreground tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex-1 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full" />
            <img
              src={heroImg}
              alt="Stickman soldier"
              className="relative w-[300px] sm:w-[400px] lg:w-[500px] drop-shadow-[0_0_30px_hsl(130_100%_50%_/_0.3)]"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
