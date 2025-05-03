import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ListChecks,
  Users,
  ArrowRightLeft,
  Headphones,
  UserPlus,
  Bell,
  User,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  TicketCheck,
  UserCircle,
} from "lucide-react";
import supabase from "@/lib/supabase";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
    { name: "Committee", href: "/committee", icon: ClipboardList },
    { name: "Members", href: "/members", icon: Users },
    { name: "Transactions", href: "/transactions", icon: ArrowRightLeft },
    { name: "Tickets", href: "/service", icon: TicketCheck },
    { name: "Requests", href: "/requests", icon: UserPlus },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Profile", href: "/profile", icon: UserCircle },
  ];

  return (
    <>
      {open && (
        <div 
          className="fixed inset-0 bg-black/30 z-40 md:hidden" 
          onClick={toggleSidebar}
        />
      )}
      
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border",
          "transition-all duration-300 ease-in-out z-50",
          "flex flex-col",
          open ? "w-64" : "w-16",
          className
        )}
      >
        <div className="flex items-center justify-between h-16 px-3 border-b border-sidebar-border">
          <div className={cn("flex items-center gap-3", !open && "justify-center w-full")}>
            <div className="min-w-8 h-8 rounded-md bg-sidebar-primary/90 flex items-center justify-center text-sidebar-primary-foreground font-medium">
              DS
            </div>
            {open && (
              <span className="text-sidebar-foreground font-medium text-base truncate">
                Dhansamuh
              </span>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden py-4">
          <nav className="space-y-1 px-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "sidebar-item group",
                    isActive && "active",
                    !open && "justify-center px-2"
                  )
                }
              >
                <item.icon className="icon min-w-5" />
                {open && <span className="truncate">{item.name}</span>}
                {!open && (
                  <div className="absolute left-full ml-2 invisible group-hover:visible bg-popover text-popover-foreground px-2 py-1 rounded text-sm whitespace-nowrap z-50">
                    {item.name}
                  </div>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto border-t border-sidebar-border p-2">
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-sidebar-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent/50 flex items-center justify-center"
            onClick={toggleSidebar}
          >
            {open ? (
              <><ChevronLeft className="h-4 w-4 mr-2" /> Collapse</>
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        </div>
      </aside>
    </>
  );
};
