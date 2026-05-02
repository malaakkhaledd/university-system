"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabaseClient";

type Course = {
  id: string;
  title: string;
  type: string;
  description: string;
  enrolled?: boolean;
};

export default function Curriculum() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // GET USER + COURSES
  useEffect(() => {
    const loadData = async () => {
      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) {
        router.push("/login");
        return;
      }

      setUserId(userData.user.id);

      // GET COURSES
      const { data: coursesData } = await supabase
        .from("courses")
        .select("*");

      // GET ENROLLMENTS FOR THIS USER
      const { data: enrollmentsData } = await supabase
        .from("enrollments")
        .select("course_id")
        .eq("user_id", userData.user.id);

      const enrolledIds = new Set(
        enrollmentsData?.map((e) => e.course_id)
      );

      // MERGE DATA
      const merged = (coursesData || []).map((course) => ({
        ...course,
        enrolled: enrolledIds.has(course.id),
      }));

      setCourses(merged);
      setLoading(false);
    };

    loadData();
  }, []);

  // ENROLL (SAVE TO DB)
  const enroll = async (courseId: string) => {
    if (!userId) return;

    await supabase.from("enrollments").insert({
      user_id: userId,
      course_id: courseId,
    });

    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, enrolled: true } : c
      )
    );
  };

  // DROP (DELETE FROM DB)
  const drop = async (courseId: string) => {
    if (!userId) return;

    await supabase
      .from("enrollments")
      .delete()
      .eq("user_id", userId)
      .eq("course_id", courseId);

    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, enrolled: false } : c
      )
    );
  };

  if (loading) {
    return <p className="p-8">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">
        Curriculum
      </h1>

      <div className="grid gap-4">

        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >

            <div>
              <h2 className="font-bold text-lg">
                {course.title}
              </h2>

              <p className="text-gray-600 text-sm">
                {course.description}
              </p>

              <p className={
                course.type === "Core"
                  ? "text-blue-700"
                  : "text-purple-700"
              }>
                {course.type}
              </p>
            </div>

            <div>

              {!course.enrolled ? (
                <button
                  className="bg-black text-white px-4 py-1 rounded"
                  onClick={() => enroll(course.id)}
                >
                  Enroll
                </button>
              ) : (
                <button
                  className="bg-red-600 text-white px-4 py-1 rounded"
                  onClick={() => drop(course.id)}
                >
                  Drop
                </button>
              )}

            </div>

          </div>
        ))}

      </div>

      <div className="mt-8">
        <button
          onClick={() => router.push("/dashboard")}
          className="bg-black text-white px-6 py-2 rounded"
        >
          ← Back to Dashboard
        </button>
      </div>

    </div>
  );
}