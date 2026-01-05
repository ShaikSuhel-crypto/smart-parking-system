import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Dashboard() {
  const [myBooking, setMyBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/");
        return;
      }

      try {
        const q = query(
          collection(db, "parkingSlots"),
          where("bookedBy", "==", user.uid)
        );

        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          setMyBooking(snapshot.docs[0].data());
        } else {
          setMyBooking(null);
        }
      } catch (err) {
        console.error("Error fetching booking:", err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  // 🔒 Prevent render until auth + data are ready
  if (loading) {
    return (
      <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", color: "white" }}>
        Loading dashboard...
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        color: "white",
      }}
    >
      <div style={{ width: "420px" }}>
        <h1 style={{ marginBottom: "20px" }}>🚗 Smart Parking Dashboard</h1>

        <div
          style={{
            background: "#1f1f1f",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          <h3>📌 Your Booking</h3>

          {myBooking ? (
            <>
              <p><b>Slot:</b> {myBooking.slotId}</p>
              <p><b>Status:</b> <span style={{ color: "red" }}>Booked</span></p>
              <p>
                <b>Booked At:</b>{" "}
                {new Date(myBooking.bookedAt?.seconds * 1000).toLocaleString()}
              </p>
            </>
          ) : (
            <p>No booking found</p>
          )}

          <button
            onClick={() => navigate("/book")}
            style={{
              width: "100%",
              marginTop: "15px",
              padding: "12px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Book Parking Slot
          </button>
        </div>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </motion.div>
  );
}

export default Dashboard;
