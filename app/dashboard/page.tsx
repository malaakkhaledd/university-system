"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabaseClient";

export default function Dashboard() {
  const router = useRouter();
  const [role, setRole] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
        return;
      }

      const userId = data.user.id;

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single();

      if (error) {
        console.log("Role fetch error:", error);
      }

      setRole(profile?.role || "student");
      setLoading(false);
    };

    loadUser();
  }, []);

  const Card = (title: string, path: string, desc: string) => (
    <div
      onClick={() => router.push(path)}
      className="bg-white shadow rounded p-6 cursor-pointer hover:shadow-lg transition"
    >
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-gray-500 mt-2">{desc}</p>
    </div>
  );

  if (loading) {
    return <div className="p-8 text-gray-600">Loading dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          University Dashboard
        </h1>

        <button
          onClick={async () => {
            await supabase.auth.signOut();
            router.push("/login");
          }}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <p className="text-gray-600 mb-6">
        Logged in as: <b>{role}</b>
      </p>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* STUDENT ONLY */}
        {role === "student" && (
          <>
            {Card("Curriculum", "/curriculum", "View courses")}
            {Card("Staff Directory", "/staff", "University staff list")}
            {Card("Announcements", "/community", "View staff announcements")}
          </>
        )}

        {/* STAFF ONLY */}
        {role === "staff" && (
          <>
            {Card("Facilities", "/facilities", "Manage room bookings")}
            {Card("Post Announcements", "/community", "Send announcements to students")}
          </>
        )}

      </div>
    </div>
  );
}