import React, { useState, useEffect } from "react";
import { Employee } from "../../types";

interface Props {
  employee: Employee;
}

const EmployeeLeave: React.FC<Props> = ({ employee }) => {
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [leaves, setLeaves] = useState<any[]>([]);

  /* LOAD */
  useEffect(() => {
    const stored = localStorage.getItem(`leaves_${employee.id}`);
    if (stored) setLeaves(JSON.parse(stored));
  }, [employee.id]);

  /* APPLY */
  const applyLeave = () => {
    if (!date || (!reason && !customReason)) return;

    const newLeave = {
      id: Date.now(),
      date,
      reason: reason === "Other" ? customReason : reason,
      status: "Pending",
    };

    const updated = [...leaves, newLeave];
    localStorage.setItem(`leaves_${employee.id}`, JSON.stringify(updated));
    setLeaves(updated);

    setDate("");
    setReason("");
    setCustomReason("");
  };

  return (
    <div className="space-y-6">
      {/* ⭐ APPLY FORM */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold mb-4">Apply Leave</h2>

        <div className="flex gap-3 flex-wrap">
          {/* DATE */}
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border px-3 py-2 rounded"
          />

          {/* DROPDOWN */}
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="">Select reason</option>
            <option value="Sick Leave">Sick Leave</option>
            <option value="Paid Leave">Paid Leave</option>
            <option value="Casual Leave">Casual Leave</option>
            <option value="Other">Other</option>
          </select>

          {/* OTHER INPUT */}
          {reason === "Other" && (
            <input
              placeholder="Enter custom reason"
              value={customReason}
              onChange={(e) => setCustomReason(e.target.value)}
              className="border px-3 py-2 rounded"
            />
          )}

          <button
            onClick={applyLeave}
            className="bg-green-500 text-white px-5 py-2 rounded"
          >
            Apply
          </button>
        </div>
      </div>

      {/* ⭐ LIST */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-bold mb-3">My Leave Requests</h3>

        {leaves.length === 0 && <p>No leave applied yet</p>}

        {leaves.map((l) => (
          <div key={l.id} className="border-b py-2 flex justify-between">
            <span>
              {l.date} — {l.reason}
            </span>
            <span className="text-orange-500 font-semibold">{l.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeLeave;