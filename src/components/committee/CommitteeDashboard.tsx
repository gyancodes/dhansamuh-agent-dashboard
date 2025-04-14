import React, { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CommitteeList } from "./CommitteeList";
import { CreateCommitteeForm } from "./CreateCommitteeForm";
import { CommitteeStats } from "./CommitteeStats";
import { Button } from "@/components/ui/button";

export const CommitteeDashboard = () => {
  const { toast } = useToast();
  const [isCreatingCommittee, setIsCreatingCommittee] = useState(false);

  return (
    <div className="space-y-4 sm:space-y-6 p-2 sm:p-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-xl sm:text-2xl font-bold">Committee Management</h1>
        {!isCreatingCommittee && (
          <Button
            onClick={() => setIsCreatingCommittee(true)}
            className="w-full sm:w-auto"
          >
            + Create Committee
          </Button>
        )}
      </div>

      {isCreatingCommittee ? (
        <div className="bg-card rounded-lg p-4 sm:p-6 shadow-sm">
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

          <Tabs defaultValue="Auction" className="w-full">
            <TabsList className="mb-4 flex flex-wrap gap-2">
              <TabsTrigger value="Auction" className="flex-grow">Auction</TabsTrigger>
              <TabsTrigger value="Lottery" className="flex-grow">Lottery</TabsTrigger>
              <TabsTrigger value="Samiti" className="flex-grow">Samiti</TabsTrigger>
            </TabsList>
            <TabsContent value="Auction">
              <CommitteeList type="Auction" />
            </TabsContent>
            <TabsContent value="Lottery">
              <CommitteeList type="Lottery" />
            </TabsContent>
            <TabsContent value="Samiti">
              <CommitteeList type="Samiti" />
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
};
