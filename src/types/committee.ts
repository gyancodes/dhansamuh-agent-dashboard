export interface Committee {
  id:string
  committee_id: string;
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