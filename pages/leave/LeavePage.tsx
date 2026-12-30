import React, { useState, useEffect } from "react";

const LeavePage = () => {
  const [leaveType, setLeaveType] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [leaves, setLeaves] = useState<any[]>([]);

  const applyLeave = () => {
    if (!leaveType || !date) return;

    const newLeave = {
      id: Date.now(),
      leaveType,
      date,
      reason,
      status: "Pending",
    };

    setLeaves([newLeave, ...leaves]);
  };

  useEffect(() => {
    const stored = localStorage.getItem("leaves");
    if (stored) setLeaves(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("leaves", JSON.stringify(leaves));
  }, [leaves]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Leave Management</h2>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <select
          className="border p-2 mr-3"
          onChange={(e) => setLeaveType(e.target.value)}
        >
          <option>Select Leave Type</option>
          <option>Sick Leave</option>
          <option>Casual Leave</option>
          <option>Earned Leave</option>
        </select>

        <input
          type="date"
          className="border p-2 mr-3"
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          placeholder="Reason"
          className="border p-2 mr-3"
          onChange={(e) => setReason(e.target.value)}
        />

        <button
          onClick={applyLeave}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Apply Leave
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-3">Leave History</h3>
        {leaves.map((l) => (
          <div key={l.id} className="border-b py-2">
            {l.leaveType} | {l.date} | {l.status}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeavePage;