import { Bell, HelpCircle } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-navbar text-navbar-foreground px-6 py-3 flex items-center justify-between">
      <span className="text-sm font-medium tracking-wide">Dashboard</span>
      <div className="flex items-center gap-3">
        <button className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center hover:bg-primary/50 transition-colors">
          <Bell className="w-4 h-4" />
        </button>
        <button className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center hover:bg-primary/50 transition-colors">
          <HelpCircle className="w-4 h-4" />
        </button>
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-sm font-semibold">
          T
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
