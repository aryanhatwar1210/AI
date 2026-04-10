import { motion } from "framer-motion";
import { Award, Lock, Target, Flame, Skull, Shield, Zap, Eye, Swords, Bomb } from "lucide-react";

const achievements = [
  { icon: Target, name: "First Blood", desc: "Get your first kill", progress: 100, unlocked: true, xp: 50 },
  { icon: Flame, name: "On Fire", desc: "Get 5 kills without dying", progress: 100, unlocked: true, xp: 200 },
  { icon: Skull, name: "Unstoppable", desc: "Get 10 kills in a row", progress: 70, unlocked: false, xp: 500 },
  { icon: Shield, name: "Tank", desc: "Survive 50 matches", progress: 100, unlocked: true, xp: 300 },
  { icon: Zap, name: "Quick Draw", desc: "Win in under 30 seconds", progress: 100, unlocked: true, xp: 400 },
  { icon: Eye, name: "Eagle Eye", desc: "100 headshots", progress: 45, unlocked: false, xp: 750 },
  { icon: Swords, name: "Duelist", desc: "Win 50 1v1 matches", progress: 88, unlocked: false, xp: 600 },
  { icon: Bomb, name: "Demolition", desc: "1000 total kills", progress: 62, unlocked: false, xp: 1000 },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative bg-secondary/20">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 border border-primary/30 bg-primary/5 font-mono text-xs tracking-[0.3em] text-primary">
            <Award className="h-3 w-3" /> PROGRESSION
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tight">
            <span className="text-foreground">ACHIEVE</span>
            <span className="neon-text">MENTS</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ scale: 1.03 }}
              className={`relative p-5 border bg-card hud-corner transition-all ${
                ach.unlocked ? "border-primary/30 neon-border" : "border-border opacity-70"
              }`}
            >
              {!ach.unlocked && (
                <Lock className="absolute top-3 right-3 h-3 w-3 text-muted-foreground" />
              )}
              <div className={`inline-flex p-2 mb-3 ${ach.unlocked ? "bg-primary/10" : "bg-secondary"}`}>
                <ach.icon className={`h-5 w-5 ${ach.unlocked ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <h3 className="font-display text-sm font-bold tracking-wider mb-1">{ach.name}</h3>
              <p className="font-body text-xs text-muted-foreground mb-3">{ach.desc}</p>
              
              {/* Progress bar */}
              <div className="h-1 bg-secondary rounded-full overflow-hidden mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${ach.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className={`h-full ${ach.unlocked ? "bg-primary" : "bg-primary/40"}`}
                />
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-[10px] text-muted-foreground">{ach.progress}%</span>
                <span className="font-mono text-[10px] text-primary">+{ach.xp} XP</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
