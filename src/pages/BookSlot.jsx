import { useEffect, useState } from "react";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";

function BookSlot() {
  const [slots, setSlots] = useState([]);
  const [selectedSlotId, setSelectedSlotId] = useState("");
  const navigate = useNavigate();

  // Fetch parking slots
  useEffect(() => {
    const fetchSlots = async () => {
      try {
        const snapshot = await getDocs(collection(db, "parkingSlots"));
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSlots(data);
      } catch (error) {
        console.error("Error fetching slots:", error);
      }
    };

    fetchSlots();
  }, []);

  // Handle booking
  const handleBooking = async () => {
    if (!selectedSlotId) {
      alert("Please select a slot");
      return;
    }

    const selectedSlot = slots.find((slot) => slot.id === selectedSlotId);

    if (selectedSlot.status === "booked") {
      alert("This slot is already booked");
      return;
    }

    try {
      const slotRef = doc(db, "parkingSlots", selectedSlotId);
      await updateDoc(slotRef, {
        status: "booked",
      });

      alert("Slot booked successfully");
      navigate("/dashboard");
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Booking failed. Try again.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#111",
        color: "white",
      }}
    >
      <div
        style={{
          width: "380px",
          padding: "24px",
          borderRadius: "12px",
          background: "#1e1e1e",
          boxShadow: "0 0 20px rgba(0,0,0,0.5)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "16px" }}>
          🚗 Book Parking Slot
        </h2>

        <select
          value={selectedSlotId}
          onChange={(e) => setSelectedSlotId(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "16px",
            borderRadius: "6px",
          }}
        >
          <option value="">Select Slot</option>
          {slots.map((slot) => (
            <option
              key={slot.id}
              value={slot.id}
              disabled={slot.status === "booked"}
            >
              {slot.slotId || slot.id} – {slot.status}
            </option>
          ))}
        </select>

        <button
          onClick={handleBooking}
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "6px",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default BookSlot;
