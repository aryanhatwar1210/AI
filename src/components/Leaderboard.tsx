import { motion } from "framer-motion";
import { Trophy, TrendingUp, TrendingDown, Minus, Crown, Medal } from "lucide-react";

const players = [
  { rank: 1, name: "xShadowKill3r", kills: 12847, deaths: 2103, wins: 892, trend: "up", avatar: "SK" },
  { rank: 2, name: "StickGod_99", kills: 11293, deaths: 2450, wins: 834, trend: "up", avatar: "SG" },
  { rank: 3, name: "FragMaster", kills: 10982, deaths: 2891, wins: 780, trend: "down", avatar: "FM" },
  { rank: 4, name: "NightSniper", kills: 9841, deaths: 3102, wins: 721, trend: "up", avatar: "NS" },
  { rank: 5, name: "BulletStorm", kills: 9234, deaths: 3450, wins: 698, trend: "stable", avatar: "BS" },
  { rank: 6, name: "GhostReaper", kills: 8912, deaths: 3201, wins: 654, trend: "down", avatar: "GR" },
  { rank: 7, name: "AimBot_Pro", kills: 8543, deaths: 3890, wins: 612, trend: "up", avatar: "AP" },
  { rank: 8, name: "DeadEyeJoe", kills: 8102, deaths: 4012, wins: 589, trend: "stable", avatar: "DJ" },
];

const getRankIcon = (rank: number) => {
  if (rank === 1) return <Crown className="h-5 w-5 text-primary" />;
  if (rank === 2) return <Medal className="h-5 w-5 text-primary/70" />;
  if (rank === 3) return <Medal className="h-5 w-5 text-primary/50" />;
  return <span className="font-mono text-sm text-muted-foreground">#{rank}</span>;
};

const getTrend = (trend: string) => {
  if (trend === "up") return <TrendingUp className="h-4 w-4 text-primary" />;
  if (trend === "down") return <TrendingDown className="h-4 w-4 text-destructive" />;
  return <Minus className="h-4 w-4 text-muted-foreground" />;
};

const Leaderboard = () => {
  return (
    <section id="leaderboard" className="py-24 relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 border border-primary/30 bg-primary/5 font-mono text-xs tracking-[0.3em] text-primary">
            <Trophy className="h-3 w-3" /> RANKINGS
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tight">
            <span className="text-foreground">LEADER</span>
            <span className="neon-text">BOARD</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="grid grid-cols-[60px_1fr_100px_100px_80px_40px] gap-2 px-4 py-3 font-mono text-xs text-muted-foreground tracking-widest border-b border-border">
            <span>RANK</span>
            <span>PLAYER</span>
            <span className="text-right">KILLS</span>
            <span className="text-right">K/D</span>
            <span className="text-right">WINS</span>
            <span></span>
          </div>

          {/* Rows */}
          {players.map((player, i) => (
            <motion.div
              key={player.rank}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`grid grid-cols-[60px_1fr_100px_100px_80px_40px] gap-2 items-center px-4 py-4 border-b border-border/50 hover:bg-secondary/50 transition-colors ${
                player.rank <= 3 ? "neon-border bg-primary/[0.02]" : ""
              }`}
            >
              <div className="flex justify-center">{getRankIcon(player.rank)}</div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 flex items-center justify-center bg-secondary border border-border font-mono text-xs text-primary">
                  {player.avatar}
                </div>
                <span className="font-mono text-sm font-semibold text-foreground">{player.name}</span>
              </div>
              <span className="text-right font-mono text-sm text-foreground">{player.kills.toLocaleString()}</span>
              <span className="text-right font-mono text-sm neon-text">
                {(player.kills / player.deaths).toFixed(2)}
              </span>
              <span className="text-right font-mono text-sm text-foreground">{player.wins}</span>
              <div className="flex justify-center">{getTrend(player.trend)}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Leaderboard;
