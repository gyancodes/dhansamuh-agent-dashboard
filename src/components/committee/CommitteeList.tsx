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
import { CommitteeView } from "./CommitteeView";
import { useNavigate } from "react-router-dom";

type CommitteeStatus = "active" | "pending" | "all";

interface Committee {
  id: string;
  committee_type: string;
  committee_code: string;
  committee_name: string;
  monthly_instalment: number;
  late_fine: number;
  loan_interest_rate: number;
  commission: number;
  total_member: number;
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
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const navigate = useNavigate();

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
      {committees.map((committee) => (
        <div key={committee.id} className="bg-card text-card-foreground rounded-lg border border-border p-4 hover:shadow-sm transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-medium">{committee.committee_name}</h3>
              <p className="text-xs text-muted-foreground">{committee.committee_code}</p>
            </div>
            <span className="text-xs bg-secondary/50 px-2 py-1 rounded">
              {committee.committee_type}
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4 text-primary" />
                <span>Monthly Instalment</span>
              </div>
              <span>₹{committee.monthly_instalment}</span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span>Instalment Date</span>
              </div>
              <span>{new Date(committee.instalment_date).toLocaleDateString()}</span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <span>Members</span>
              </div>
              <span>{committee.total_member - committee.seat_left}/{committee.total_member}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Interest</span>
                <p>{committee.loan_interest_rate}%</p>
              </div>
              <div>
                <span className="text-muted-foreground">Commission</span>
                <p>{committee.commission}%</p>
              </div>
              <div>
                <span className="text-muted-foreground">Late Fine</span>
                <p>₹{committee.late_fine}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Month</span>
                <p>{committee.current_month}</p>
              </div>
            </div>

            <div className="text-xs space-y-1">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Start: {new Date(committee.start_date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-primary" />
                <span className="font-medium text-primary">Auction: {new Date(committee.auction_date).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button 
              className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-sm rounded transition-colors"
              onClick={() => navigate(`/committees/${committee.id}`)}
            >
              <Eye className="h-3 w-3" />
              View
            </button>
            <button className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-secondary/50 hover:bg-secondary text-sm rounded transition-colors">
              <Edit className="h-3 w-3" />
              Edit
            </button>
            <button 
              className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-green-500/10 hover:bg-green-500/20 text-green-600 text-sm rounded transition-colors"
              onClick={() => {
                // Add auction start logic here
                console.log('Start auction for committee:', committee.id);
              }}
            >
              <Calendar className="h-3 w-3" />
              Auction
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};