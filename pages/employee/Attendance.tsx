import React, { useState, useEffect } from "react";
import { Employee } from "../../types";

interface Props {
  employee: Employee;
}

const EmployeeAttendance: React.FC<Props> = ({ employee }) => {
  const todayObj = new Date();
  const today = todayObj.toISOString().split("T")[0];

  /* ⭐ AUTO MONTH DAYS (28/29/30/31) */
  const workingDays = new Date(
    todayObj.getFullYear(),
    todayObj.getMonth() + 1,
    0
  ).getDate();

  const [attendance, setAttendance] = useState<any>({});

  /* LOAD */
  useEffect(() => {
    const stored = localStorage.getItem(`attendance_${employee.id}`);
    if (stored) {
      setAttendance(JSON.parse(stored));
    }
  }, [employee.id]);

  /* DERIVED */
  const todayRecord = attendance[today];

  /* SAVE */
  const saveAttendance = (data: any) => {
    localStorage.setItem(`attendance_${employee.id}`, JSON.stringify(data));
    setAttendance(data);
  };

  /* CHECK IN */
  const handleCheckIn = () => {
    if (todayRecord?.checkIn) return;

    const updated = {
      ...attendance,
      [today]: {
        date: today,
        checkIn: new Date().toLocaleTimeString(),
        checkOut: null,
        status: "Present",
      },
    };

    saveAttendance(updated);
  };

  /* CHECK OUT */
  const handleCheckOut = () => {
    if (!todayRecord?.checkIn || todayRecord?.checkOut) return;

    const updated = {
      ...attendance,
      [today]: {
        ...todayRecord,
        checkOut: new Date().toLocaleTimeString(),
      },
    };

    saveAttendance(updated);
  };

  /* ⭐ FILTER ONLY CURRENT MONTH RECORDS */
  const currentMonthRecords = Object.values(attendance).filter((r: any) => {
    const d = new Date(r.date);
    return (
      d.getMonth() === todayObj.getMonth() &&
      d.getFullYear() === todayObj.getFullYear()
    );
  });

  const presentDays = currentMonthRecords.length;
  const absentDays = workingDays - presentDays;

  return (
    <div className="space-y-8">
      {/* ⭐ CHECK PANEL */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold mb-3">Today's Attendance</h2>

        <button
          onClick={handleCheckIn}
          className="bg-green-500 text-white px-4 py-2 mr-2 rounded"
        >
          Check In
        </button>

        <button
          onClick={handleCheckOut}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Check Out
        </button>

        <div className="mt-3 text-sm">
          <p>Check In: {todayRecord?.checkIn || "-"}</p>
          <p>Check Out: {todayRecord?.checkOut || "-"}</p>
        </div>
      </div>

      {/* ⭐ MONTH STRIP */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-bold mb-4">Monthly Attendance</h3>

        <div className="flex flex-wrap gap-2">
          {Array.from({ length: workingDays }).map((_, i) => {
            const day = i + 1;

            const record = currentMonthRecords.find(
              (r: any) => new Date(r.date).getDate() === day
            );

            const isPresent = !!record;

            return (
              <div
                key={i}
                className={`w-10 h-14 rounded-xl flex items-center justify-center text-xs font-bold
                ${
                  isPresent
                    ? "bg-emerald-500 text-white"
                    : "bg-red-100 text-red-400"
                }`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      {/* ⭐ METRICS */}
      <div className="bg-white p-6 rounded-xl shadow">
        <p>Total Working Days: {workingDays}</p>
        <p>Days Present: {presentDays}</p>
        <p>Days Absent: {absentDays}</p>
      </div>
    </div>
  );
};

export default EmployeeAttendance;