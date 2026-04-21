import { useEffect, useState } from "react";

function Home() {
  const [data, setData] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/home", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, //  send token
          },
        });

        const result = await response.text(); // because backend sends plain text

        if (response.ok) {
          setData(result);
          setError("");
        } else {
          setError(result || "Failed to fetch");
          setData("");
        }
      } catch (err) {
        setError("Server error");
        setData("");
        console.log(err);
      }
    };

    fetchHome();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Home Page</h2>

      {data && <p style={{ color: "green" }}>{data}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Home;
