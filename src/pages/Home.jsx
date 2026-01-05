import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>🚗 Smart Parking System</h1>
      <p>Find and book parking slots easily</p>

      <button
        onClick={() => navigate("/login")}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Home;
