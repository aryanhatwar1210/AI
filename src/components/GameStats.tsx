import { motion } from "framer-motion";
import { Activity, Target, Clock, Users, Skull, Trophy } from "lucide-react";

const stats = [
  { icon: Target, label: "Total Kills", value: "48.2M", change: "+12.4%" },
  { icon: Users, label: "Active Players", value: "890K", change: "+8.1%" },
  { icon: Clock, label: "Hours Played", value: "2.1M", change: "+15.7%" },
  { icon: Skull, label: "Matches Today", value: "34,291", change: "+5.3%" },
  { icon: Trophy, label: "Tournaments", value: "127", change: "LIVE" },
  { icon: Activity, label: "Server Uptime", value: "99.9%", change: "STABLE" },
];

const GameStats = () => {
  return (
    <section id="stats" className="py-24 relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 border border-primary/30 bg-primary/5 font-mono text-xs tracking-[0.3em] text-primary">
            <Activity className="h-3 w-3" /> LIVE DATA
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tight">
            <span className="text-foreground">GAME </span>
            <span className="neon-text">STATS</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative p-6 border border-border bg-card hud-corner hover:neon-border transition-all group"
            >
              <stat.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors mb-4" />
              <div className="font-display text-3xl font-black neon-text mb-1">{stat.value}</div>
              <div className="font-mono text-xs text-muted-foreground tracking-widest mb-2">{stat.label}</div>
              <div className={`inline-block px-2 py-0.5 font-mono text-[10px] tracking-wider ${
                stat.change === "LIVE" || stat.change === "STABLE"
                  ? "bg-primary/10 text-primary"
                  : "bg-primary/5 text-primary/80"
              }`}>
                {stat.change}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GameStats;
