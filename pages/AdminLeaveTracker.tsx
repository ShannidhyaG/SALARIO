import React, { useEffect, useState } from "react";
import { Employee } from "../types";

interface Leave {
  id: string;
  employeeId: string;
  from: string;
  to: string;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
}

interface Props {
  employees: Employee[];
}

const AdminLeaveTracker: React.FC<Props> = ({ employees }) => {
  const [leaves, setLeaves] = useState<Leave[]>([]);

  /* LOAD ALL EMPLOYEE LEAVES */
  useEffect(() => {
    const allLeaves: Leave[] = [];

    employees.forEach((emp) => {
      const stored = localStorage.getItem(`leaves_${emp.id}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.forEach((l: Leave) =>
          allLeaves.push({ ...l, employeeId: emp.id })
        );
      }
    });

    setLeaves(allLeaves);
  }, [employees]);

  /* UPDATE STATUS */
  const updateStatus = (leaveId: string, empId: string, status: "Approved" | "Rejected") => {
    const stored = localStorage.getItem(`leaves_${empId}`);
    if (!stored) return;

    const parsed = JSON.parse(stored);

    const updated = parsed.map((l: Leave) =>
      l.id === leaveId ? { ...l, status } : l
    );

    localStorage.setItem(`leaves_${empId}`, JSON.stringify(updated));

    /* refresh UI */
    setLeaves((prev) =>
      prev.map((l) => (l.id === leaveId ? { ...l, status } : l))
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">
      <h2 className="text-xl font-bold">Admin Leave Tracker</h2>

      {leaves.length === 0 && <p>No leave requests</p>}

      {leaves.map((leave) => {
        const emp = employees.find((e) => e.id === leave.employeeId);

        return (
          <div
            key={leave.id}
            className="border p-4 rounded flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{emp?.fullName}</p>
              <p className="text-sm">
                {leave.from} → {leave.to}
              </p>
              <p className="text-sm">Reason: {leave.reason}</p>
              <p className="text-sm font-bold">Status: {leave.status}</p>
            </div>

            {leave.status === "Pending" && (
              <div className="space-x-2">
                <button
                  onClick={() =>
                    updateStatus(leave.id, leave.employeeId, "Approved")
                  }
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    updateStatus(leave.id, leave.employeeId, "Rejected")
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AdminLeaveTracker;