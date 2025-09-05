// components/BudgetList.tsx
"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, orderBy, Timestamp } from 'firebase/firestore';

// Define a type for our budget document for TypeScript
interface Budget {
  id: string;
  name: string;
  overallAmount: number;
  startDate: Timestamp;
  endDate: Timestamp;
}

export default function BudgetList() {
  const { user } = useAuth();
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const budgetsColRef = collection(db, 'users', user.uid, 'budgets');
      const q = query(budgetsColRef, orderBy('startDate', 'desc'));

      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const budgetsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...(doc.data() as Omit<Budget, 'id'>)
        }));
        setBudgets(budgetsData);
        setLoading(false);
      });

      // Cleanup subscription on unmount
      return () => unsubscribe();
    }
  }, [user]);

  if (loading) {
    return <p>Loading budgets...</p>;
  }

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Your Budgets</h2>
      {budgets.length > 0 ? (
        <div className="space-y-4">
          {budgets.map((budget) => (
            <div key={budget.id} className="p-4 bg-white rounded-lg shadow-md flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">{budget.name}</h3>
                <p className="text-gray-600">
                  {/* Format amount to currency */}
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(budget.overallAmount)}
                </p>
              </div>
              <div className='text-right text-sm text-gray-500'>
                <p>{budget.startDate.toDate().toLocaleDateString()} - {budget.endDate.toDate().toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="p-4 bg-white rounded-lg shadow-md text-gray-500">You haven't created any budgets yet. Add one above to get started!</p>
      )}
    </div>
  );
}