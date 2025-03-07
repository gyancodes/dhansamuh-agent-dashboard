
import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { PageTransition } from "./PageTransition";

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} />
      <main className={`flex-1 transition-all duration-300 ease-in-out overflow-auto ${sidebarOpen ? "ml-64" : "ml-20"}`}>
        <div className="container mx-auto p-6">
          <PageTransition>
            {children}
          </PageTransition>
        </div>
      </main>
    </div>
  );
};
