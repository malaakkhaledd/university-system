"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabaseClient";

type Announcement = {
  id: string;
  title: string;
  message: string;
  created_by?: string;
  created_at?: string;
};

export default function Community() {
  const router = useRouter();

  const [role, setRole] = useState<string>("student");
  const [posts, setPosts] = useState<Announcement[]>([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [userId, setUserId] = useState<string | null>(null);

  // LOAD DATA
  useEffect(() => {
    const load = async () => {
      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) return;

      setUserId(userData.user.id);

      // GET ROLE
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userData.user.id)
        .single();

      setRole(profile?.role || "student");

      // GET ANNOUNCEMENTS
      const { data } = await supabase
        .from("announcements")
        .select("*")
        .order("created_at", { ascending: false });

      setPosts(data || []);
    };

    load();
  }, []);

  // POST ANNOUNCEMENT (STAFF ONLY)
  const postAnnouncement = async () => {
    if (!title || !message || !userId) return;

    const { error } = await supabase.from("announcements").insert([
      {
        title,
        message,
        created_by: userId, // ✅ FIXED
      },
    ]);

    if (error) {
      console.log("Insert error:", error);
      return;
    }

    setTitle("");
    setMessage("");

    // refresh list
    const { data } = await supabase
      .from("announcements")
      .select("*")
      .order("created_at", { ascending: false });

    setPosts(data || []);
  };

  // DELETE (STAFF ONLY)
  const deleteAnnouncement = async (id: string) => {
    const { error } = await supabase
      .from("announcements")
      .delete()
      .eq("id", id);

    if (error) {
      console.log("Delete error:", error);
      return;
    }

    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="p-8">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-2xl font-bold">
          Announcements
        </h1>

        <button
          onClick={() => router.push("/dashboard")}
          className="bg-gray-800 text-white px-4 py-2 rounded"
        >
          ← Back to Dashboard
        </button>

      </div>

      {/* STAFF POST BOX */}
      {role === "staff" && (
        <div className="bg-white p-4 shadow rounded mb-6">

          <h2 className="font-bold mb-2">
            Post Announcement
          </h2>

          <input
            className="border p-2 w-full mb-2"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-2"
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            onClick={postAnnouncement}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Post
          </button>
        </div>
      )}

      {/* ANNOUNCEMENTS LIST */}
      <div className="space-y-4">

        {posts.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow p-4 rounded flex justify-between items-start"
          >

            {/* TEXT */}
            <div>
              <h2 className="font-bold text-lg">
                {p.title}
              </h2>

              <p className="text-gray-600">
                {p.message}
              </p>
            </div>

            {/* DELETE BUTTON */}
            {role === "staff" && (
              <button
                onClick={() => deleteAnnouncement(p.id)}
                className="bg-red-500 text-white px-3 py-1 rounded text-sm"
              >
                Delete
              </button>
            )}

          </div>
        ))}

      </div>

    </div>
  );
}