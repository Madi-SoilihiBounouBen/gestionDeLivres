import { useEffect, useState } from "react";

import Banner from "./components/Banner";

function App() {
  const [status, setStatus] = useState("Chargement...");

  useEffect(() => {
    fetch("http://localhost:3012/api/status")
      .then((response) => response.json())
      .then((data) => {
        setStatus(data.message);
      })
      .catch(() => {
        setStatus("Back-end indisponible");
      });
  }, []);

  return (
    <Banner />


  );
}

export default App;
