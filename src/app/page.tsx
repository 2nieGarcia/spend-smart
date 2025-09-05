// app/page.tsx
"use client";

import { useAuth } from "@/context/AuthContext";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import AuthForm from "@/components/AuthForm";
import CreateBudgetForm from "@/components/CreateBudgetForm"; // <-- IMPORT
import BudgetList from "@/components/BudgetList";           // <-- IMPORT

export default function Home() {
  const { user, loading } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (loading) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-8">
      {user ? (
        // --- CONTENT FOR LOGGED-IN USERS ---
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            >
              Log Out
            </button>
          </div>
          
          {/* BUDGET CREATION AND LIST */}
          <CreateBudgetForm />
          <BudgetList />

        </div>
      ) : (
        // --- CONTENT FOR LOGGED-OUT USERS ---
        <AuthForm />
      )}
    </main>
  );
}