import { Crosshair } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12 bg-card/50">
    <div className="container">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Crosshair className="h-5 w-5 text-primary" />
          <span className="font-display text-sm font-bold tracking-widest neon-text">STICKWAR</span>
        </div>
        <div className="flex gap-6">
          {["Terms", "Privacy", "Support", "Discord"].map((link) => (
            <a key={link} href="#" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors tracking-wider">
              {link}
            </a>
          ))}
        </div>
        <p className="font-mono text-xs text-muted-foreground">© 2026 STICKWAR. ALL RIGHTS RESERVED.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
