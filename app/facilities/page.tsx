"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";

type Course = {
  id: string;
  title: string;
  type: string;
  description: string;
  enrolled?: boolean;
  enrollmentId?: string | null;
};

export default function Curriculum() {
  const router = useRouter();

  const [courses, setCourses] = useState<Course[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  // LOAD COURSES + ENROLLMENT STATUS
  useEffect(() => {
    const load = async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) return;

      setUserId(userData.user.id);

      // get courses
      const { data: coursesData } = await supabase
        .from("courses")
        .select("*");

      // get enrollments for this user
      const { data: enrollmentsData } = await supabase
        .from("enrollments")
        .select("*")
        .eq("user_id", userData.user.id);

      const enrolledMap = new Map(
        (enrollmentsData || []).map((e) => [e.course_id, e.id])
      );

      const merged = (coursesData || []).map((c) => ({
        ...c,
        enrolled: enrolledMap.has(c.id),
        enrollmentId: enrolledMap.get(c.id) || null,
      }));

      setCourses(merged);
    };

    load();
  }, []);

  // ENROLL (DB INSERT)
  const enroll = async (courseId: string) => {
    if (!userId) return;

    const { data, error } = await supabase
      .from("enrollments")
      .insert({
        user_id: userId,
        course_id: courseId,
      })
      .select()
      .single();

    if (error) {
      console.log("Enroll error:", error);
      return;
    }

    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? { ...c, enrolled: true, enrollmentId: data.id }
          : c
      )
    );
  };

  // DROP (DB DELETE)
  const drop = async (courseId: string, enrollmentId: string | null) => {
    if (!enrollmentId) return;

    const { error } = await supabase
      .from("enrollments")
      .delete()
      .eq("id", enrollmentId);

    if (error) {
      console.log("Drop error:", error);
      return;
    }

    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? { ...c, enrolled: false, enrollmentId: null }
          : c
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">
        Curriculum
      </h1>

      <div className="space-y-4">

        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white p-4 shadow rounded flex justify-between"
          >

            <div>
              <h2 className="font-bold">
                {course.title}
              </h2>

              <p className="text-gray-500">
                {course.type}
              </p>
            </div>

            <div>

              {!course.enrolled ? (
                <button
                  onClick={() => enroll(course.id)}
                  className="bg-black text-white px-3 py-1 rounded"
                >
                  Enroll
                </button>
              ) : (
                <button
                  onClick={() =>
                    drop(course.id, course.enrollmentId || null)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Drop
                </button>
              )}

            </div>

          </div>
        ))}

      </div>

      <button
        onClick={() => router.push("/dashboard")}
        className="mt-6 bg-black text-white px-4 py-2 rounded"
      >
        Back
      </button>

    </div>
  );
}