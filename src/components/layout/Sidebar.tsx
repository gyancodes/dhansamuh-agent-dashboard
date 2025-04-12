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
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ open, toggleSidebar, className }) => {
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
    // { name: "Payments", href: "/payments", icon: CreditCard },
    { name: "Service", href: "/service", icon: Headphones },
    { name: "Requests", href: "/requests", icon: UserPlus },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Profile", href: "/profile", icon: User },
  ];

  return (
    <>
      {open && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={toggleSidebar}
        />
      )}
      
      <aside
        className={`
          fixed left-0 top-0 h-screen bg-sidebar 
          border-r border-sidebar-border 
          transition-all duration-300 ease-in-out 
          z-50 ${open ? "w-64" : "w-20"} 
          ${className}
        `}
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
      </aside>
    </>
  );
};
