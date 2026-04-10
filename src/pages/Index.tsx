import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Leaderboard from "@/components/Leaderboard";
import Achievements from "@/components/Achievements";
import GameStats from "@/components/GameStats";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <Leaderboard />
      <Achievements />
      <GameStats />
      <Footer />
    </div>
  );
};

export default Index;
