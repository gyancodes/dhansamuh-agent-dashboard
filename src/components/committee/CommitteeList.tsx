import React, { useEffect, useState } from "react";
import {
  Eye,
  Edit,
  Users,
  Calendar,
  IndianRupee,
  AlertCircle,
} from "lucide-react";
import supabase from "@/lib/supabase";

type CommitteeStatus = "active" | "pending" | "all";

interface Committee {
  id: string;
  type: string;
  committee_code: string;
  name: string;
  monthly_instalment: number;
  late_fine: number;
  loan_interest_rate: number;
  commission: number;
  total_members: number;
  seat_left: number;
  current_month: number;
  auction_date: string;
  start_date: string;
  instalment_date: string;
}

export const CommitteeList: React.FC<{ status: CommitteeStatus }> = ({
  status,
}) => {
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommittees = async () => {
      try {
        const { data, error } = await supabase.from("committees").select("*");
        if (error) throw error;
        setCommittees(data || []);
      } catch (error) {
        console.error("Error fetching committees:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCommittees();
  }, [status]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {committees.length === 0 ? (
        <div className="col-span-full flex flex-col items-center justify-center min-h-[300px] bg-secondary dark:bg-secondary rounded-lg p-8">
          <AlertCircle className="h-8 w-8 text-muted-foreground mb-2" />
          <p className="text-muted-foreground text-sm">No committees found</p>
        </div>
      ) : (
        committees.map((committee) => (
          <div 
            key={committee.id} 
            className="bg-card text-card-foreground rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
          >
            {/* Card Header */}
            <div className="p-5 pb-3 border-b border-border flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">{committee.name}</h3>
                <p className="text-sm text-muted-foreground">Code: {committee.committee_code}</p>
              </div>
              <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium uppercase tracking-wide">
                {committee.type}
              </span>
            </div>
            
            {/* Card Content */}
            <div className="p-5 space-y-4">
              {/* Monthly Amount */}
              <div className="flex justify-between items-center p-3 bg-muted dark:bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-primary" />
                  <span className="text-foreground">Monthly Amount</span>
                </div>
                <span className="font-medium">₹{committee.monthly_instalment}</span>
              </div>

              {/* Members */}
              <div className="flex justify-between items-center p-3 bg-muted dark:bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-foreground">Members</span>
                </div>
                <div>
                  <span className="font-medium">
                    <span className="text-primary">{committee.total_members - committee.seat_left}</span>/{committee.total_members}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">({committee.seat_left} left)</span>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-muted dark:bg-muted p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Interest Rate</p>
                  <p className="font-medium">{committee.loan_interest_rate}%</p>
                </div>
                <div className="bg-muted dark:bg-muted p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Commission</p>
                  <p className="font-medium">{committee.commission}%</p>
                </div>
                <div className="bg-muted dark:bg-muted p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Late Fine</p>
                  <p className="font-medium">₹{committee.late_fine}</p>
                </div>
                <div className="bg-muted dark:bg-muted p-2 rounded-lg">
                  <p className="text-xs text-muted-foreground">Current Month</p>
                  <p className="font-medium">{committee.current_month}</p>
                </div>
              </div>

              {/* Dates */}
              <div className="space-y-2 mt-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>Start: {new Date(committee.start_date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>Auction: {new Date(committee.auction_date).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="px-5 py-4 border-t border-border flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-lg transition-colors">
                <Eye className="h-4 w-4" />
                <span>View</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 border border-border hover:bg-accent text-foreground font-medium rounded-lg transition-colors">
                <Edit className="h-4 w-4" />
                <span>Edit</span>
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};