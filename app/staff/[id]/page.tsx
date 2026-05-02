"use client";

import { useParams, useRouter } from "next/navigation";

export default function StaffProfile() {
  const params = useParams();
  const router = useRouter();

  const id = String(params?.id);

  const staff = [
    {
      id: "1",
      name: "Dr. Ahmed Hassan",
      role: "Professor",
      department: "Computer Science",
      email: "ahmed@university.com",
      bio: "Expert in algorithms and distributed systems.",
    },
    {
      id: "2",
      name: "Dr. Sara Mohamed",
      role: "Lecturer",
      department: "Software Engineering",
      email: "sara@university.com",
      bio: "Focuses on software architecture and design.",
    },
    {
      id: "3",
      name: "Mr. Khaled Ali",
      role: "Teaching Assistant",
      department: "AI Department",
      email: "khaled@university.com",
      bio: "Assists in AI and machine learning courses.",
    },
    {
      id: "4",
      name: "Ms. Mona Youssef",
      role: "Administrator",
      department: "University Office",
      email: "mona@university.com",
      bio: "Handles university administration.",
    },
  ];

  const member = staff.find((s) => s.id === id);

  if (!member) {
    return (
      <div className="p-8">
        <h1 className="text-xl font-bold">Staff not found</h1>

        <button
          className="mt-4 bg-black text-white px-4 py-2 rounded"
          onClick={() => router.push("/staff")}
        >
          Back to Staff
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-4">
        {member.name}
      </h1>

      <div className="bg-white shadow rounded p-6">
        <p><strong>Role:</strong> {member.role}</p>
        <p><strong>Department:</strong> {member.department}</p>
        <p><strong>Email:</strong> {member.email}</p>

        <p className="mt-4 text-gray-600">
          {member.bio}
        </p>
      </div>

      <button
        className="mt-6 bg-black text-white px-6 py-2 rounded"
        onClick={() => router.push("/staff")}
      >
        ← Back to Staff
      </button>
    </div>
  );
}