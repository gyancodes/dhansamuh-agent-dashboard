
import React, { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CommitteeList } from "./CommitteeList";
import { CreateCommitteeForm } from "./CreateCommitteeForm";
import { CommitteeStats } from "./CommitteeStats";

export const CommitteeDashboard = () => {
  const { toast } = useToast();
  const [isCreatingCommittee, setIsCreatingCommittee] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Committee Management</h1>
        {!isCreatingCommittee && (
          <button 
            onClick={() => setIsCreatingCommittee(true)}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
          >
            + Create Committee
          </button>
        )}
      </div>

      {isCreatingCommittee ? (
        <div className="glass-card rounded-xl p-6 animate-fade-in shadow-card">
          <CreateCommitteeForm 
            onCancel={() => setIsCreatingCommittee(false)}
            onSuccess={() => {
              setIsCreatingCommittee(false);
              toast({
                title: "Committee Created",
                description: "The committee has been created successfully.",
              });
            }}
          />
        </div>
      ) : (
        <>
          <CommitteeStats />
          
          <Tabs defaultValue="active" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="active">Active Committees</TabsTrigger>
              <TabsTrigger value="pending">Pending Committees</TabsTrigger>
              <TabsTrigger value="all">All Committees</TabsTrigger>
            </TabsList>
            <TabsContent value="active">
              <CommitteeList status="active" />
            </TabsContent>
            <TabsContent value="pending">
              <CommitteeList status="pending" />
            </TabsContent>
            <TabsContent value="all">
              <CommitteeList status="all" />
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
};
