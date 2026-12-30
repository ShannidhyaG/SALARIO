import React from "react";
import { Employee } from "../types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

interface Props {
  employees: Employee[];
}

const COLORS = ["#10b981", "#ef4444"];

const AdminAttendanceTracker: React.FC<Props> = ({ employees }) => {
  const chartData = employees.map((emp) => {
    const stored = localStorage.getItem(`attendance_${emp.id}`);
    const parsed = stored ? JSON.parse(stored) : {};

    const present = Object.keys(parsed).length;
    const absent = 26 - present;

    return {
      name: emp.fullName,
      present,
      absent
    };
  });

  const totalPresent = chartData.reduce((a, b) => a + b.present, 0);
  const totalAbsent = chartData.reduce((a, b) => a + b.absent, 0);

  const pieData = [
    { name: "Present", value: totalPresent },
    { name: "Absent", value: totalAbsent }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Attendance Tracker</h1>

      {/* BAR CHART */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-3">Employee Attendance Bar Graph</h2>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="present" fill="#10b981" />
            <Bar dataKey="absent" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* PIE CHART */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-3">Overall Attendance Ratio</h2>

        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={pieData} dataKey="value" outerRadius={80} label>
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* LIST */}
      <div className="bg-white p-6 rounded-xl shadow">
        {employees.map((emp) => {
          const stored = localStorage.getItem(`attendance_${emp.id}`);
          const parsed = stored ? JSON.parse(stored) : {};

          return (
            <div key={emp.id} className="border-b py-2">
              <p className="font-semibold">{emp.fullName}</p>
              {Object.keys(parsed).length === 0 ? (
                <p className="text-gray-400">No attendance</p>
              ) : (
                Object.values(parsed).map((rec: any, i) => (
                  <p key={i} className="text-sm">
                    {rec.date} → In: {rec.checkIn || "-"} | Out: {rec.checkOut || "-"}
                  </p>
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminAttendanceTracker;