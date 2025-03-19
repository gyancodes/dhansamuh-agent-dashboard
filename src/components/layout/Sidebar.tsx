import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ListChecks,
  Users,
  ArrowRightLeft,
  CreditCard,
  Headphones,
  UserPlus,
  Bell,
  User,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import supabase from "@/lib/supabase";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface AgentDetails {
  full_name: string;
  email: string;
  // avatar_url?: string;
}

interface SidebarProps {
  open: boolean;
  toggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ open, toggleSidebar }) => {
  const [userDetails, setUserDetails] = useState<AgentDetails | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isDarkMode, toggleDarkMode } = useTheme();

  useEffect(() => {
    const fetchAgentDetails = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          const { data, error } = await supabase
            .from("agents")
            .select("full_name, email")
            .eq("agent_id", user.id)
            .single();

          if (error) throw error;
          setUserDetails(data);
        }
      } catch (error) {
        console.error("Error fetching agent details:", error);
      }
    };

    fetchAgentDetails();
  }, []);

  const navigationItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Committee", href: "/committee", icon: ListChecks },
    { name: "Members", href: "/members", icon: Users },
    { name: "Transactions", href: "/transactions", icon: ArrowRightLeft },
    { name: "Payments", href: "/payments", icon: CreditCard },
    { name: "Service", href: "/service", icon: Headphones },
    { name: "Requests", href: "/requests", icon: UserPlus },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Profile", href: "/profile", icon: User },
  ];

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      toast({
        title: "Logged out successfully",
        description: "See you next time!",
      });
      navigate("/login");
    } catch (error: any) {
      toast({
        title: "Logout failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <aside
      className={`${
        open ? "w-64" : "w-20"
      } fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out z-50`}
    >
      <div className="flex items-center h-16 px-4 border-b border-sidebar-border">
        <div
          className={`flex items-center gap-3 overflow-hidden ${
            open ? "" : "justify-center"
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-semibold animate-pulse-soft">
            DS
          </div>
          <span
            className={`text-sidebar-foreground font-semibold text-lg transition-opacity duration-300 ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            Dhansamuh
          </span>
        </div>
        <button
          onClick={toggleSidebar}
          className="ml-auto text-sidebar-foreground/70 hover:text-sidebar-foreground p-1 rounded-md hover:bg-sidebar-accent transition-colors"
        >
          {open ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-2 space-y-1">
          {navigationItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) => `
                sidebar-item group
                ${isActive ? "active" : ""}
              `}
            >
              <item.icon className="icon" />
              <span
                className={`transition-all duration-300 ${
                  open ? "opacity-100" : "opacity-0 w-0 h-0 absolute"
                }`}
              >
                {item.name}
              </span>
              {!open && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-sidebar-accent rounded-md text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {item.name}
                </div>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <div className={`flex items-center gap-3 ${open ? "" : "justify-center"}`}>
          <div className="min-w-[2rem] w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center">
            {userDetails?.avatar_url ? (
              <img
                src={userDetails.avatar_url}
                alt={userDetails.full_name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <User size={18} className="text-sidebar-foreground/80" />
            )}
          </div>
          {open && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {userDetails?.full_name || "Loading..."}
              </p>
              <p className="text-xs text-sidebar-foreground/70 truncate">
                {userDetails?.email || "Loading..."}
              </p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="text-sidebar-foreground/70 hover:text-sidebar-foreground p-2 rounded-md hover:bg-sidebar-accent transition-colors flex-shrink-0"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-0 right-0 px-4">
        <div className="flex items-center justify-between p-2 rounded-lg bg-sidebar-accent/10">
          <div className="flex items-center gap-2">
            {isDarkMode ? <Moon size={18} className="text-sidebar-foreground" /> : <Sun size={18} className="text-sidebar-foreground" />}
            {open && <span className="text-sidebar-foreground">Dark Mode</span>}
          </div>
          <Switch
            checked={isDarkMode}
            onCheckedChange={toggleDarkMode}
            className="data-[state=checked]:bg-primary"
          />
        </div>
      </div>
    </aside>
  );
};
