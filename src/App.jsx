

import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";



import { useEffect, useState } from "react";

export default function AttendanceApp() {
  const [employeeName, setEmployeeName] = useState("");
  const [location, setLocation] = useState("กำลังโหลด GPS...");
  const [history, setHistory] = useState([]);

  // โหลดข้อมูลตอนเปิดเว็บ
  useEffect(() => {
    getLocation();

    const savedHistory = localStorage.getItem("attendanceHistory");

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // GPS
  const getLocation = () => {
    if (!navigator.geolocation) {
      setLocation("อุปกรณ์ไม่รองรับ GPS");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setLocation(
          `Lat: ${lat.toFixed(5)} | Lng: ${lng.toFixed(5)}`
        );
      },
      () => {
        setLocation("ไม่สามารถดึง GPS ได้");
      }
    );
  };

  // เวลา
  const getCurrentTime = () => {
    return new Date().toLocaleTimeString("th-TH");
  };

  // วันที่
  const getCurrentDate = () => {
    return new Date().toLocaleDateString("th-TH");
  };

  // บันทึกข้อมูล
  const saveRecord = (type) => {
    if (!employeeName) {
      alert("กรุณากรอกชื่อพนักงาน");
      return;
    }

    const newRecord = {
      employee: employeeName,
      type: type,
      time: getCurrentTime(),
      date: getCurrentDate(),
      location: location,
    };

    const updatedHistory = [newRecord, ...history];

    setHistory(updatedHistory);

    // เก็บลงเครื่อง
    localStorage.setItem(
      "attendanceHistory",
      JSON.stringify(updatedHistory)
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>ระบบลงเวลาเข้างาน</h1>

        {/* กรอกชื่อ */}
        <input
          type="text"
          placeholder="กรอกชื่อพนักงาน"
          value={employeeName}
          onChange={(e) => setEmployeeName(e.target.value)}
          style={styles.input}
        />

        {/* GPS */}
        <div style={styles.box}>
          <p style={styles.label}>ตำแหน่งปัจจุบัน</p>
          <p>{location}</p>
        </div>

        {/* ปุ่ม */}
        <div style={styles.buttonGroup}>
          <button
            style={styles.checkInBtn}
            onClick={() => saveRecord("เข้างาน")}
          >
            เข้างาน
          </button>

          <button
            style={styles.checkOutBtn}
            onClick={() => saveRecord("ออกงาน")}
          >
            ออกงาน
          </button>
        </div>

        {/* ประวัติ */}
        <div style={styles.historyBox}>
          <h3>ประวัติการลงเวลา</h3>

          {history.length === 0 ? (
            <p>ยังไม่มีข้อมูล</p>
          ) : (
            history.map((item, index) => (
              <div key={index} style={styles.historyItem}>
                <p>
                  <strong>{item.employee}</strong>
                </p>

                <p>{item.type}</p>

                <p>{item.date}</p>

                <p>{item.time}</p>

                <p>{item.location}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f3f4f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 0 15px rgba(0,0,0,0.1)",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "15px",
    borderRadius: "12px",
    border: "1px solid #ccc",
    marginBottom: "15px",
    fontSize: "16px",
    boxSizing: "border-box",
  },

  box: {
    background: "#f9fafb",
    padding: "15px",
    borderRadius: "15px",
    marginBottom: "15px",
  },

  label: {
    fontWeight: "bold",
    marginBottom: "5px",
  },

  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  checkInBtn: {
    flex: 1,
    background: "#16a34a",
    color: "white",
    padding: "15px",
    border: "none",
    borderRadius: "15px",
    fontSize: "16px",
    cursor: "pointer",
  },

  checkOutBtn: {
    flex: 1,
    background: "#dc2626",
    color: "white",
    padding: "15px",
    border: "none",
    borderRadius: "15px",
    fontSize: "16px",
    cursor: "pointer",
  },

  historyBox: {
    marginTop: "20px",
  },

  historyItem: {
    background: "#f9fafb",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "10px",
    border: "1px solid #eee",
  },
};