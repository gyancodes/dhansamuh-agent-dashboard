import React, { useEffect, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Globe, MapIcon } from "lucide-react";
import supabase from "@/lib/supabase";

interface AdminProfile {
  full_name: string;
  email: string;
  phone: string;
  zone: string;
  region: string;
}

export default function Profile() {
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminProfile = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          const { data, error } = await supabase
            .from("agents")
            .select("full_name, email, phone, zone, region")
            .eq("agent_id", user.id)
            .single();

          if (error) throw error;
          setProfile(data);
        }
      } catch (error) {
        console.error("Error fetching admin profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminProfile();
  }, []);

  if (loading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-full">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="container mx-auto py-6 px-4 max-w-3xl">
        <Card className="hover:shadow-sm transition-shadow duration-300">
          <CardHeader className="border-b">
            <CardTitle className="text-xl">Profile Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <div className="bg-primary text-white w-full h-full rounded-full flex items-center justify-center text-xl font-medium">
                  {profile?.full_name?.charAt(0)}
                </div>
              </Avatar>
              <div>
                <h2 className="text-xl font-medium">{profile?.full_name}</h2>
                <Badge className="mt-1">Administrator</Badge>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="flex items-center space-x-3 p-2">
                <Mail className="h-5 w-5 text-gray-500" />
                <span>{profile?.email}</span>
              </div>
              <div className="flex items-center space-x-3 p-2">
                <Phone className="h-5 w-5 text-gray-500" />
                <span>{profile?.phone}</span>
              </div>
              <div className="flex items-center space-x-3 p-2">
                <Globe className="h-5 w-5 text-gray-500" />
                <span>Zone: {profile?.zone}</span>
              </div>
              <div className="flex items-center space-x-3 p-2">
                <MapIcon className="h-5 w-5 text-gray-500" />
                <span>Region: {profile?.region}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
