import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8083/api/hello")  // Make sure this matches your backend port
      .then((response) => setMessage(response.data))
      .catch((error) => console.error("Error connecting to backend:", error));
  }, []);

  return (
    <div>
      <h2>Response from Backend:</h2>
      <p>{message}</p>
    </div>
  );
}

export default App;
