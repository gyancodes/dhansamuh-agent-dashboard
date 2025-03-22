
import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { PageTransition } from "./PageTransition";
import { useMediaQuery } from "@/hooks/use-media-query";

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  React.useEffect(() => {
    setSidebarOpen(isDesktop);
  }, [isDesktop]);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar 
        open={sidebarOpen} 
        toggleSidebar={toggleSidebar}
        className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      />
      <div 
        className={`
          flex-1 
          flex 
          flex-col 
          min-h-screen 
          transition-all 
          duration-300 
          ease-in-out 
          ${sidebarOpen ? "md:ml-64" : "md:ml-20"}
        `}
      >
        <TopBar toggleSidebar={toggleSidebar} />
        <main 
          className="
            flex-1 
            container 
            mx-auto 
            p-4 
            md:p-6 
            mt-16
            relative
            z-0
          "
        >
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
};
