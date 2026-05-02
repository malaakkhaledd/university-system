"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabaseClient";
import Layout from "../components/Layout";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return alert(error.message);
    router.push("/dashboard");
  };

  const signup = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) return alert(error.message);
    alert("Check your email or login now");
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white p-6 shadow rounded">
        <h1 className="text-xl font-bold mb-4">University Login</h1>

        <input
          className="border w-full p-2 mb-2"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border w-full p-2 mb-4"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="bg-black text-white w-full p-2 mb-2"
          onClick={login}
        >
          Login
        </button>

        <button
          className="bg-gray-500 text-white w-full p-2"
          onClick={signup}
        >
          Sign Up
        </button>
      </div>
    </Layout>
  );
}