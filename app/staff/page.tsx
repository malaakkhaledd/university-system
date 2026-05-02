"use client";

import { useRouter } from "next/navigation";

export default function Staff() {
  const router = useRouter();

  const staff = [
    {
      id: "1",
      name: "Dr. Ahmed Hassan",
      role: "Professor",
      department: "Computer Science",
      email: "ahmed@university.com",
    },
    {
      id: "2",
      name: "Dr. Sara Mohamed",
      role: "Lecturer",
      department: "Software Engineering",
      email: "sara@university.com",
    },
    {
      id: "3",
      name: "Mr. Khaled Ali",
      role: "Teaching Assistant",
      department: "AI Department",
      email: "khaled@university.com",
    },
    {
      id: "4",
      name: "Ms. Mona Youssef",
      role: "Administrator",
      department: "University Office",
      email: "mona@university.com",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Staff Module</h1>

      {/* STAFF LIST */}
      <div className="grid gap-4">
        {staff.map((member) => (
          <div
            key={member.id}
            className="bg-white shadow rounded p-4 flex justify-between items-center"
          >
            <div>
              <h2 className="font-bold text-lg">{member.name}</h2>
              <p className="text-gray-600">{member.role}</p>
              <p className="text-gray-500 text-sm">{member.department}</p>
              <p className="text-gray-400 text-sm">{member.email}</p>
            </div>

            <button
              className="bg-black text-white px-3 py-1 rounded text-sm"
              onClick={() => router.push(`/staff/${member.id}`)}
            >
              View Profile
            </button>
          </div>
        ))}
      </div>

      {/* BACK TO DASHBOARD BUTTON */}
      <div className="mt-8">
        <button
          className="bg-black text-white px-6 py-2 rounded"
          onClick={() => router.push("/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}