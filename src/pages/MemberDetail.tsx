
import React from "react";
import { useParams } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { MemberProfile } from "@/components/members/MemberProfile";

const MemberDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  return (
    <AppLayout>
      <MemberProfile memberId={id} />
    </AppLayout>
  );
};

export default MemberDetail;
