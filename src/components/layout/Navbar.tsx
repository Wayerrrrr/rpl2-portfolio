import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, Camera, LogIn, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home", icon: LayoutDashboard },
    { to: "/class-structure", label: "Struktur Kelas", icon: GraduationCap },
    { to: "/students", label: "Siswa/i", icon: Users },
    { to: "/gallery", label: "Galeri", icon: Camera },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold text-foreground">SMK Tamansiswa 2 Jakarta</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.to;
            return (
              <Link key={link.to} to={link.to}>
                <Button
                  variant="ghost"
                  className={cn(
                    "gap-2",
                    isActive && "bg-primary/10 text-primary"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Button>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* <Link to="/login">
            <Button variant="default" className="gap-2">
              <LogIn className="h-4 w-4" />
              Login
            </Button>
          </Link> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
