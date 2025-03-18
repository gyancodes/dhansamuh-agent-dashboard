import React, { useEffect, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Clock, User, Mail, Phone, Globe, MapIcon } from "lucide-react";
import supabase from "@/lib/supabase";

interface AdminProfile {
  agent_id: string;
  full_name: string;
  email: string;
  phone: string;
  zone: string;
  region: string;
}

interface Location {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
}

export default function Profile() {
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [location, setLocation] = useState<Location | null>(null);
  const [loginTime] = useState<Date>(new Date());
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
            .select("*")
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

    const fetchLocation = async () => {
      try {
        const position = await new Promise<GeolocationPosition>(
          (resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject);
          }
        );

        const response = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}`
        );
        const data = await response.json();

        setLocation({
          city: data.city,
          region: data.principalSubdivision,
          country: data.countryName,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      } catch (error) {
        console.error("Error fetching location:", error);
      }
    };

    fetchAdminProfile();
    fetchLocation();
  }, []);

  if (loading) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="container mx-auto py-8 px-4 space-y-8 max-w-7xl">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="px-4 py-2 text-lg animate-pulse">
            Active
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="md:col-span-2 hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="border-b">
              <CardTitle className="text-2xl">Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8 p-6">
              <div className="flex items-center space-x-6">
                <Avatar className="h-24 w-24 ring-4 ring-primary/20">
                  <div className="bg-gradient-to-br from-primary to-purple-600 text-white w-full h-full rounded-full flex items-center justify-center text-3xl font-bold">
                    {profile?.full_name?.charAt(0)}
                  </div>
                </Avatar>
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold">{profile?.full_name}</h2>
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                    Administrator
                  </Badge>
                </div>
              </div>

              <Separator className="bg-gradient-to-r from-primary/20 to-purple-600/20" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                    <User className="h-5 w-5 text-primary" />
                    <span className="font-medium">ID: {profile?.agent_id}</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                    <Mail className="h-5 w-5 text-primary" />
                    <span className="font-medium">{profile?.email}</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                    <Phone className="h-5 w-5 text-primary" />
                    <span className="font-medium">{profile?.phone}</span>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                    <Globe className="h-5 w-5 text-primary" />
                    <span className="font-medium">Zone: {profile?.zone}</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                    <MapIcon className="h-5 w-5 text-primary" />
                    <span className="font-medium">
                      Region: {profile?.region}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="border-b">
              <CardTitle className="text-2xl">Current Session</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <div className="space-y-6">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="font-medium">
                    {loginTime.toLocaleString()}
                  </span>
                </div>
                {location && (
                  <>
                    <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                      <MapPin className="h-5 w-5 text-primary" />
                      <span className="font-medium">
                        {location.city}, {location.region}
                      </span>
                    </div>
                    <div className="ml-8 p-2 text-sm bg-gray-50 rounded-md dark:bg-gray-800">
                      <span className="font-mono">
                        {location.latitude.toFixed(4)},{" "}
                        {location.longitude.toFixed(4)}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
