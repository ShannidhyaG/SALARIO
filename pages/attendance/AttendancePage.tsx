import React, { useState, useEffect, useRef } from "react";

const AttendancePage = () => {
  const [attendance, setAttendance] = useState({
    checkIn: null as string | null,
    checkOut: null as string | null,
    checkedIn: false,
  });

  const isFirstLoad = useRef(true);

  useEffect(() => {
    const stored = localStorage.getItem("attendance");
    if (stored) {
      setAttendance(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    localStorage.setItem("attendance", JSON.stringify(attendance));
  }, [attendance]);

  const handleCheckIn = () => {
    const time = new Date().toLocaleTimeString();
    setAttendance({
      checkIn: time,
      checkOut: null,
      checkedIn: true,
    });
  };

  const handleCheckOut = () => {
    const time = new Date().toLocaleTimeString();
    setAttendance({
      ...attendance,
      checkOut: time,
      checkedIn: false,
    });
  };

  const handleReset = () => {
    if (!window.confirm("Reset attendance?")) return;

    localStorage.removeItem("attendance");
    setAttendance({
      checkIn: null,
      checkOut: null,
      checkedIn: false,
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Attendance</h2>

      <button
        onClick={handleCheckIn}
        className="bg-green-500 text-white px-4 py-2 mr-2 rounded"
      >
        Check In
      </button>

      <button
        onClick={handleCheckOut}
        className="bg-red-500 text-white px-4 py-2 mr-2 rounded"
      >
        Check Out
      </button>

      <button
        onClick={handleReset}
        className="bg-gray-500 text-white px-4 py-2 rounded"
      >
        Reset
      </button>

      <div className="mt-4">
        <p>Check In: {attendance.checkIn || "-"}</p>
        <p>Check Out: {attendance.checkOut || "-"}</p>
        <p>Status: {attendance.checkedIn ? "Checked In" : "Checked Out"}</p>
      </div>
    </div>
  );
};

export default AttendancePage;
