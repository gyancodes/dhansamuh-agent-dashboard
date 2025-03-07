
import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { CommitteeDashboard } from "@/components/committee/CommitteeDashboard";

const Committee: React.FC = () => {
  return (
    <AppLayout>
      <CommitteeDashboard />
    </AppLayout>
  );
};

export default Committee;
